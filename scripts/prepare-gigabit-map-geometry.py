"""Freeze the map's public GIS inputs and exact H3 outlines for offline rendering."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import gzip
import json
from pathlib import Path
import subprocess
from urllib.parse import urlencode
from urllib.request import urlopen

ROADS = "https://arcgis.metc.state.mn.us/data2/rest/services/transportation/Road_Centerlines/FeatureServer/0"
LAYERS = {
    "municipalities": (
        "https://feat.gisdata.mn.gov/arcgis/rest/services/MnGeo/CTU/MapServer/0",
        "1=1", "feature_name,gnis_feature_id",
    ),
    "interstates": (ROADS, "ROUTE_SYS = '01' AND ROUTE_ID IS NOT NULL", "ROUTE_ID,ST_CONCAT"),
    "lexington": (
        ROADS, "UPPER(ST_NAME) = 'LEXINGTON' AND ST_POS_TYP = 'Avenue'",
        "ROUTE_ID,ST_CONCAT",
    ),
    "arterials": (
        ROADS, "ROUTE_SYS IN ('02','03','04') AND ROUTE_ID IS NOT NULL",
        "ROUTE_ID,ST_CONCAT",
    ),
    "water": (
        "https://enterprise.gisdata.mn.gov/aghost/rest/services/us_mn_state_dnr/water_mn_public_waters/FeatureServer/1",
        "acres >= 12 AND gnis_name IS NOT NULL", "gnis_name,acres",
    ),
}
FETCH_ENVELOPE = "-93.25,45.015,-93.035,45.145"
# The H3 selection and rendered viewport use the same envelope.
CELL_ENVELOPE = [-93.226, 45.024, -93.061, 45.119]
H3_PROGRAM = """
const h3 = require(process.argv[1]);
const [west, south, east, north] = JSON.parse(process.argv[2]);
const ring = [[south, west], [south, east], [north, east], [north, west]];
const cells = h3.polygonToCellsExperimental(
  ring, 8, h3.POLYGON_TO_CELLS_FLAGS.containmentOverlapping
).sort();
console.log(JSON.stringify(Object.fromEntries(cells.map(cell => [
  cell, h3.cellToBoundary(cell, true)
]))));
"""


def api_json(url, params):
    with urlopen(f"{url}?{urlencode(params)}", timeout=30) as response:
        result = json.load(response)
    if "error" in result:
        raise RuntimeError(result["error"])
    return result


def download(entry):
    layer, (url, where, fields) = entry
    query = {
        "where": where, "outFields": fields, "geometry": FETCH_ENVELOPE,
        "geometryType": "esriGeometryEnvelope", "inSR": 4326, "outSR": 4326,
        "spatialRel": "esriSpatialRelIntersects",
    }
    endpoint = f"{url}/query"
    data = api_json(endpoint, dict(query, f="geojson"))
    expected = api_json(endpoint, dict(query, f="json", returnCountOnly="true"))["count"]
    features = data["features"]
    if not expected or len(features) != expected:
        raise ValueError(f"{layer}: received {len(features)} of {expected} features")
    return layer, {"source": url, "where": where, "features": features}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--h3", type=Path, required=True, help="Path to a temporary unpacked h3-js package")
    inputs = parser.add_mutually_exclusive_group(required=True)
    inputs.add_argument("--retrieved", help="Retrieval date for a fresh download (YYYY-MM-DD)")
    inputs.add_argument("--from-snapshot", type=Path, help="Reuse a frozen public basemap")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if args.from_snapshot:
        with gzip.open(args.from_snapshot, "rt", encoding="utf-8") as stream:
            snapshot = json.load(stream)
    else:
        with ThreadPoolExecutor() as pool:
            layers = dict(pool.map(download, LAYERS.items()))
        snapshot = {"retrieved": args.retrieved, "query_envelope": FETCH_ENVELOPE, "layers": layers}
    west, south, east, north = map(float, snapshot["query_envelope"].split(","))
    if not (west <= CELL_ENVELOPE[0] < CELL_ENVELOPE[2] <= east
            and south <= CELL_ENVELOPE[1] < CELL_ENVELOPE[3] <= north):
        raise ValueError("The frozen basemap does not cover the requested frame")
    cells = json.loads(subprocess.check_output(
        ["node", "-e", H3_PROGRAM, str(args.h3.resolve()), json.dumps(CELL_ENVELOPE)]
    ))
    data = {
        **snapshot, "cells": cells, "cell_envelope": CELL_ENVELOPE,
        "h3_js": json.loads((args.h3 / "package.json").read_text())["version"],
    }
    args.output.write_bytes(gzip.compress(json.dumps(data, separators=(",", ":")).encode(), mtime=0))


if __name__ == "__main__":
    main()
