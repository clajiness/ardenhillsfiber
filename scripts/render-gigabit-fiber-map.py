"""Render publication maps and a cell-count CSV using local inputs and Python only."""

import argparse
from collections import Counter
import csv
import gzip
from hashlib import file_digest
from html import escape
import io
import json
from math import asinh, cos, radians, tan
from pathlib import Path
import re
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
SNAPSHOT = "June 30, 2026"
REVISION = "December 22, 2026"
X, Y, WIDTH = 36, 150, 982
PAPER, SURFACE, INK, SEA = "#f8f6ef", "#fffdf8", "#182c38", "#315f58"
MUTED, RULE, WASH = "#495a5c", "#cbd2c9", "#e9efe8"
BINS = [
    (0, "#f8f6ef", "0"),
    (24, "#d6e5dc", "1–24"),
    (99, "#a5c7b7", "25–99"),
    (249, "#72a593", "100–249"),
    (float("inf"), "#467b6d", "250+"),
]


def qualified_locations(archive):
    locations = {}
    qualifying_rows = 0
    with ZipFile(archive) as bundle:
        files = [name for name in bundle.namelist() if name.endswith(".csv")]
        if len(files) != 1 or not files[0].endswith("_J26_22dec2026.csv"):
            raise ValueError("Expected the June 2026 Minnesota fiber CSV, revision December 22")
        with bundle.open(files[0]) as stream:
            for row in csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig", newline="")):
                if row["state_usps"] != "MN":
                    raise ValueError("Expected Minnesota records only")
                if row["technology"] != "50" or row["business_residential_code"] not in {"R", "X"}:
                    continue
                if (int(row["max_advertised_download_speed"]) < 1000
                        or int(row["max_advertised_upload_speed"]) < 100):
                    continue
                qualifying_rows += 1
                location = row["location_id"]
                cell, block = row["h3_res8_id"], row["block_geoid"]
                if not location.isdecimal() or not re.fullmatch(r"88[0-9a-f]{13}", cell):
                    raise ValueError("A qualifying row lacks a valid location or H3 resolution-8 ID")
                if not re.fullmatch(r"27[0-9]{13}", block):
                    raise ValueError("A qualifying row lacks a Minnesota census block GEOID")
                if locations.setdefault(location, (cell, block)) != (cell, block):
                    raise ValueError("A qualifying location has inconsistent FCC geography")
    return Counter(cell for cell, _ in locations.values()), qualifying_rows


def parts(geometry):
    paths = geometry["coordinates"]
    kind = geometry["type"]
    if kind == "LineString":
        return [paths], False
    if kind == "MultiLineString":
        return paths, False
    if kind == "Polygon":
        return paths, True
    if kind == "MultiPolygon":
        return [ring for polygon in paths for ring in polygon], True
    raise ValueError(f"Unexpected geometry: {kind}")


def text(x, y, content, style="", **attributes):
    attrs = "".join(f' {key.replace("_", "-")}="{escape(str(val), quote=True)}"'
                    for key, val in attributes.items())
    return f'<text x="{x:.1f}" y="{y:.1f}" class="{style}"{attrs}>{escape(content)}</text>'


def render(geometry, counts, *, map_only=False):
    west, south, east, north = geometry["cell_envelope"]
    mercator_y = lambda lat: asinh(tan(radians(lat)))
    scale = WIDTH / radians(east - west)
    height = (mercator_y(north) - mercator_y(south)) * scale
    footer = Y + height + 42
    canvas_height = round(footer + 53)

    def project(point):
        lon, lat = point
        return X + radians(lon - west) * scale, Y + (mercator_y(north) - mercator_y(lat)) * scale

    def path_data(lines, close):
        commands = []
        for line in lines:
            if not line:
                continue
            projected = list(map(project, line))
            xs, ys = zip(*projected)
            if max(xs) < X or min(xs) > X + WIDTH or max(ys) < Y or min(ys) > Y + height:
                continue
            points = " ".join(f"{px:.1f} {py:.1f}" for px, py in projected)
            commands.append(f"M{points}{'Z' if close else ''}")
        return " ".join(commands)

    def feature_data(feature):
        return path_data(*parts(feature["geometry"]))

    def path(d, style, **attrs):
        extra = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in attrs.items())
        return f'<path class="{style}" d="{d}"{extra}/>'

    def features(layer):
        return geometry["layers"][layer]["features"]

    arden = [feature for feature in features("municipalities")
             if feature["properties"]["gnis_feature_id"] == 2393979]
    i694 = [feature for feature in features("interstates")
            if feature["properties"]["ROUTE_ID"] == "0100000000000694"
            or feature["properties"]["ST_CONCAT"] == "Interstate 694"]
    lexington = features("lexington")
    if len(arden) != 1 or not i694 or not lexington:
        raise ValueError("Expected Arden Hills, Interstate 694 and Lexington Avenue geometry")
    arden_rings, _ = parts(arden[0]["geometry"])
    if not all(west < lon < east and south < lat < north for ring in arden_rings for lon, lat in ring):
        raise ValueError("The full Arden Hills boundary must fit inside the frame")

    layers = [
        path(path_data([ring], True), "cell", fill=next(color for top, color, _ in BINS if counts[cell] <= top))
        for cell, ring in geometry["cells"].items()
    ]
    layers.extend(path(feature_data(f), "water") for f in features("water"))
    layers.extend(path(feature_data(f), "minor") for f in features("arterials"))
    layers.extend(path(feature_data(f), "boundary") for f in features("municipalities"))
    layers.extend(path(feature_data(f), "interstate") for f in features("interstates"))
    for route, style in ((i694, "i694"), (lexington, "lexington")):
        network = " ".join(feature_data(feature) for feature in route)
        layers += [path(network, "road-casing"), path(network, style)]
    layers += [path(feature_data(arden[0]), "arden-outline-halo"),
               path(feature_data(arden[0]), "arden-outline")]

    for name, lon, lat in [
        ("Mounds View", -93.210, 45.102),
        ("North Oaks", -93.091, 45.103), ("New Brighton", -93.205, 45.061),
        ("Arden Hills", -93.171, 45.074), ("Shoreview", -93.122, 45.080),
        ("Vadnais Heights", -93.077, 45.057),
        ("Little Canada", -93.097, 45.041),
        ("Roseville", -93.158, 45.030), ("St. Anthony", -93.215, 45.034),
    ]:
        px, py = project((lon, lat))
        layers.append(text(px, py, name, "map-place arden-name" if name == "Arden Hills" else "map-place"))

    def route_label(title, route, target, dx, dy, width, color):
        x, y = project(target)
        best_point = None
        best_distance = float("inf")
        for feature in route:
            lines, _ = parts(feature["geometry"])
            for line in lines:
                points = list(map(project, line))
                for (a, b), (c, d) in zip(points, points[1:]):
                    vx, vy = c - a, d - b
                    length = vx * vx + vy * vy
                    t = max(0, min(1, ((x - a) * vx + (y - b) * vy) / length)) if length else 0
                    px, py = a + t * vx, b + t * vy
                    distance = (x - px) ** 2 + (y - py) ** 2
                    if distance < best_distance:
                        best_point, best_distance = (px, py), distance
        px, py = best_point
        lx, ly = px + dx, py + dy
        return (
            f'<path d="M{px:.1f} {py:.1f}L{lx:.1f} {ly:.1f}" stroke="{color}" stroke-width="2"/>'
            f'<circle cx="{px:.1f}" cy="{py:.1f}" r="3" fill="{color}"/>'
            f'<rect x="{lx-width/2:.1f}" y="{ly-15:.1f}" width="{width}" height="30" rx="4" fill="{color}"/>'
            + text(lx, ly + 5, title, "route-label")
        )

    layers += [
        route_label("I-694", i694, (-93.204, 45.070), -28, -23, 68, INK),
        route_label("Lexington Avenue", lexington, (-93.147, 45.092), 78, -19, 158, SEA),
    ]
    land_uses = [
        ("1", "Arden Hills Army Training Site", (-93.160, 45.097)),
        ("2", "Rice Creek Commons redevelopment", (-93.180, 45.090)),
    ]
    for number, name, point in land_uses:
        px, py = project(point)
        layers.append(
            f'<g><title>{escape(name)}</title><circle cx="{px:.1f}" cy="{py:.1f}" r="12" class="site-marker"/>'
            + text(px, py + 5, number, "site-number") + "</g>"
        )
    scale_bar = scale * 1609.344 / (6378137 * cos(radians((north + south) / 2)))
    bottom = Y + height
    panel_x = 1062
    caption = (
        "Counts of distinct FCC locations with a reported residential fiber offering at or above "
        "1,000 Mbps download and 100 Mbps upload. The June 30, 2026 snapshot uses the December 22 revised file. "
        "Later construction is outside the snapshot. Counts cover each full hexagon, including across city and map edges, "
        "and do not measure percentages, households or subscriptions. Land-use markers identify the Army Training Site "
        "and Rice Creek Commons redevelopment area, as shown on the city’s ownership map."
    )
    view = (f'{X} {Y} {WIDTH} {height:.2f}' if map_only else f'0 0 1400 {canvas_height}')
    natural_width, natural_height = (WIDTH, round(height)) if map_only else (1400, canvas_height)
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{natural_width}" height="{natural_height}" viewBox="{view}" role="img" aria-labelledby="title description">',
        '<title id="title">Where providers reported gigabit fiber near Arden Hills</title>',
        f'<desc id="description">{escape(caption)}</desc>',
        f"""<style>
        text{{font-family:system-ui,-apple-system,sans-serif;fill:{INK}}}
        .serif{{font-family:Georgia,serif}} .eyebrow{{font-size:13px;font-weight:700;letter-spacing:1.9px;fill:{SEA}}}
        .headline{{font-size:46px}} .subhead{{font-size:18px;fill:{MUTED}}}
        .cell{{stroke:#718b83;stroke-width:.7;stroke-opacity:.62}} .water{{fill:#b6cbd0;fill-opacity:.32;stroke:#7f9ca4;stroke-width:.8}}
        .water,.boundary,.arden-outline,.arden-outline-halo{{fill-rule:evenodd}}
        .minor,.interstate,.boundary,.i694,.lexington,.road-casing,.arden-outline,.arden-outline-halo{{fill:none;stroke-linejoin:round;stroke-linecap:round}}
        .minor{{stroke:#7d8b82;stroke-width:.85;opacity:.68}}
        .boundary{{stroke:#374c53;stroke-width:1.2;stroke-dasharray:4 3}}
        .interstate{{stroke:#65737a;stroke-width:1.6}} .road-casing{{stroke:#fffdf8;stroke-width:5.2}}
        .i694{{stroke:{INK};stroke-width:2.8}} .lexington{{stroke:#41676b;stroke-width:2.3}}
        .arden-outline-halo{{stroke:#fffdf8;stroke-width:6.4}} .arden-outline{{stroke:{INK};stroke-width:3}}
        .map-place{{font-size:16px;font-weight:700;text-anchor:middle;paint-order:stroke;stroke:{SURFACE};stroke-width:4px;stroke-linejoin:round}}
        .arden-name{{font-family:Georgia,serif;font-size:27px;stroke-width:5px}}
        .route-label{{font-size:14px;font-weight:750;text-anchor:middle;fill:{SURFACE}}}
        .site-marker{{fill:{SURFACE};stroke:{INK};stroke-width:2}}
        .site-number{{font-size:14px;font-weight:750;text-anchor:middle}}
        .source{{font-size:13px;fill:{MUTED}}} .legend{{font-size:17px;font-weight:650}} .aside{{font-size:15px;fill:{MUTED}}}
        </style>""",
        f'<defs><clipPath id="extent"><rect x="{X}" y="{Y}" width="{WIDTH}" height="{height:.2f}"/></clipPath></defs>',
    ]
    if not map_only:
        svg += [
            f'<rect width="1400" height="{canvas_height}" fill="{PAPER}"/>',
            f'<path d="M36 20H1364" stroke="{SEA}" stroke-width="4"/>',
            text(36, 50, "ARDEN HILLS FIBER  /  FCC AVAILABILITY", "eyebrow"),
            text(36, 101, "The fiber divide", "serif headline"),
            text(36, 130, f"Reported gigabit fiber near Arden Hills  ·  {SNAPSHOT} snapshot", "subhead"),
        ]
    svg += [
        f'<rect x="{X}" y="{Y}" width="{WIDTH}" height="{height:.2f}" fill="{PAPER}"/>',
        f'<g clip-path="url(#extent)">{"".join(layers)}</g>',
        f'<rect x="{X}" y="{Y}" width="{WIDTH}" height="{height:.2f}" fill="none" stroke="{RULE}"/>',
        f'<g><rect x="49" y="{bottom-52:.1f}" width="{scale_bar+27:.1f}" height="39" rx="3" fill="{SURFACE}"/>',
        f'<path d="M62 {bottom-30:.1f}v-6h{scale_bar:.1f}v6" fill="none" stroke="{INK}" stroke-width="1.5"/>',
        text(62 + scale_bar/2, bottom-18, "1 mi", "source", text_anchor="middle"), '</g>',
        f'<rect x="969" y="162" width="35" height="52" rx="3" fill="{SURFACE}"/>',
        text(986, 179, "N", "legend", text_anchor="middle"),
        f'<path d="M986 185l-6 17 6-3 6 3z" fill="{INK}"/>',
    ]
    if map_only:
        return "\n".join(svg + ["</svg>"]) + "\n"
    svg += [
        f'<rect x="1042" y="{Y}" width="322" height="{height:.2f}" fill="{SURFACE}" stroke="{RULE}"/>',
        text(panel_x, 182, "REPORTED AVAILABILITY", "eyebrow"),
        text(panel_x, 222, "Locations per hexagon", "serif", font_size=28),
        text(panel_x, 250, "Residential fiber ≥1,000/100 Mbps", "aside"),
    ]
    for i, (_, color, label) in enumerate(BINS):
        y = 277 + i * 35
        svg += [f'<rect x="{panel_x}" y="{y}" width="28" height="22" rx="2" fill="{color}" stroke="#718b83"/>',
                text(panel_x+43, y+17, label, "legend")]

    svg += [
        f'<path d="M{panel_x} 466h282" stroke="{RULE}"/>',
        text(panel_x, 498, "READING THE MAP", "eyebrow"),
        f'<path d="M{panel_x} 519h26" stroke="{INK}" stroke-width="3"/>',
        text(panel_x+43, 524, "Arden Hills city limit", "aside"),
        f'<path d="M{panel_x} 547h26" stroke="#374c53" stroke-width="1.4" stroke-dasharray="4 3"/>',
        text(panel_x+43, 552, "Other municipal limits", "aside"),
    ]
    for index, (number, name, _) in enumerate(land_uses):
        y = 581 + index * 30
        svg += [
            f'<circle cx="{panel_x+13}" cy="{y-4}" r="10" class="site-marker"/>',
            text(panel_x+13, y+1, number, "site-number"),
            text(panel_x+43, y, name, "aside"),
        ]
    for i, line in enumerate([
        "A location is counted once, even if",
        "several providers reported an offer.",
        "",
        "Hexagons can cross city limits.",
        "Counts cover the full cell, and are",
        "not percentages or household totals.",
        "Counts also vary with housing density.",
        "",
        "Zero means no qualifying locations",
        "were reported in this file.",
        "Later construction is outside",
        "the June 30, 2026 snapshot.",
    ]):
        if line:
            svg.append(text(panel_x, 651+i*19, line, "aside"))
    svg += [
        text(36, footer, f"FCC Broadband Data Collection · {SNAPSHOT} snapshot · {REVISION} file revision · H3 resolution 8", "source"),
        text(36, footer+22, "Boundaries: MnGeo CTU   •   Roads: MetroGIS   •   Water reference: Minnesota DNR Public Waters Inventory", "source"),
        text(36, footer+43, "Land-use context: City of Arden Hills’ map of current uses of the former Twin Cities Army Ammunition Plant", "source"),
        "</svg>",
    ]
    return "\n".join(svg) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--geometry", type=Path, default=ROOT/"docs/gis/arden-hills-geometry.json.gz")
    parser.add_argument("--image", type=Path, default=ROOT/"public/maps/arden-hills-gigabit-fiber-june-2026.svg")
    parser.add_argument("--map-only", type=Path, default=ROOT/"public/maps/arden-hills-gigabit-fiber-map.svg")
    parser.add_argument("--counts", type=Path, default=ROOT/"public/maps/arden-hills-gigabit-fiber-cell-counts.csv")
    args = parser.parse_args()
    with gzip.open(args.geometry, "rt", encoding="utf-8") as stream:
        geometry = json.load(stream)
    counts, rows = qualified_locations(args.archive)
    cells = sorted(geometry["cells"])
    if not cells or not any(counts[cell] for cell in cells):
        raise ValueError("No qualifying FCC records match the prepared study area")
    args.image.write_text(render(geometry, counts), encoding="utf-8")
    args.map_only.write_text(render(geometry, counts, map_only=True), encoding="utf-8")
    with args.counts.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(["h3_resolution_8", "qualifying_locations"])
        writer.writerows((cell, counts[cell]) for cell in cells)
    with args.archive.open("rb") as stream:
        print("Archive SHA-256:", file_digest(stream, "sha256").hexdigest())
    print(f"Minnesota: {rows:,} qualifying rows, {sum(counts.values()):,} distinct locations.")
    print(f"Map: {len(cells)} whole cells intersect the frame, {sum(counts[cell] for cell in cells):,} qualifying locations.")
    print(f"Nonzero cells: {sum(bool(counts[cell]) for cell in cells)}, maximum count: {max(counts[cell] for cell in cells):,}.")


if __name__ == "__main__":
    main()
