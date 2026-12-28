# Arden Hills residential gigabit fiber map

Publication map based on the June 30, 2026 availability snapshot.

[Open the static map](../public/maps/arden-hills-gigabit-fiber-june-2026.svg) · [Download the exact counts by H3 cell](../public/maps/arden-hills-gigabit-fiber-cell-counts.csv)

## What the map measures

The map shows how many distinct locations in each H3 resolution-8 cell had at least one provider report residential fiber to the premises at **1,000 Mbps download and 100 Mbps upload or faster**. It uses the **June 30, 2026** FCC observation period and the **December 22, 2026** revision tag in the supplied Minnesota archive. The later revision date does not change the observation date. [FCC June 2026 reporting notice](https://docs.fcc.gov/public/attachments/DA-26-630A1.pdf#page=1)

The map frame extends south to include the entire Arden Hills boundary. Across the 210 cells intersecting the frame, 123 had at least one qualifying location and 87 had none. The full cells contain 14,937 qualifying locations, with at most 736 in any one cell. These figures include entire edge cells. They are neither an Arden Hills municipal total nor a total clipped to the map frame. City boundaries provide context and do not assign locations within a cell to one city or another. Denser cells may have higher counts even if their coverage share is lower. A zero means the supplied archive has no qualifying row for that cell.

## Sources and method

| Input | Use |
| --- | --- |
| [FCC National Broadband Map downloads](https://broadbandmap.fcc.gov/data-download) and [FCC codes and speed definitions](https://help.bdc.fcc.gov/hc/en-us/articles/5291395792283-How-to-Format-Fixed-Broadband-Availability-Polygons) | Operator-supplied `bdc_27_FibertothePremises_fixed_broadband_J26_22dec2026.zip`. SHA-256 `ded17dbb76e441396fd2025306c563ac2839d0fd0733172f10c913f15cd5fa85`. Only the aggregate counts are included in the project. |
| [MnGeo City, Township and Unorganized Territory polygons](https://feat.gisdata.mn.gov/arcgis/rest/services/MnGeo/CTU/MapServer) | Municipal boundaries, retrieved December 27, 2026. Arden Hills is GNIS 2393979. The thicker outline identifies that city. |
| [MetroGIS Road Centerlines](https://arcgis.metc.state.mn.us/data2/rest/services/transportation/Road_Centerlines/FeatureServer/0) and [MnDOT’s interchange record](https://www.dot.state.mn.us/funding/projects/ramsey.html) | Mainlines and context, retrieved December 27, 2026. I-694 is selected by route ID or the signed road name on coded interstate segments. Lexington Avenue is selected by street name and type. The [city roadway record](https://www.cityofardenhills.org/AgendaCenter/ViewFile/Agenda/_09092026-1458?MOBILE=ON&packet=true#page=116) identifies Lexington Avenue as Ramsey County CSAH 51. |
| [Minnesota DNR Public Waters Inventory](https://www.dnr.state.mn.us/waters/watermgmt_section/pwi/maps.html) | Selected basin outlines for reference, not an inventory of all water bodies. The public basin layer was retrieved December 27, 2026. Water shading does not change the FCC cell counts. |
| [Arden Hills site ownership map](https://www.cityofardenhills.org/1268/Hillview-Business-Park) | The official map identifies the Army Training Site and Rice Creek Commons redevelopment. The rendered markers locate the general sites and do not mark parcel boundaries or classify hexagon land use. |
| [H3 boundary functions](https://h3geo.org/docs/api/indexing/) | Cell outlines generated with H3 JS 4.4.0 from FCC resolution-8 identifiers. The base geography and outlines are frozen in [the local input bundle](gis/arden-hills-geometry.json.gz). The map uses Web Mercator and an approximate one-mile scale at the frame’s midpoint. |

The renderer streams the CSV and retains technology `50` and service codes `R` or `X`. Both advertised speeds must meet the thresholds on the same row. The filter retains 1,205,554 Minnesota provider rows, which deduplicate by `location_id` to 1,128,971 locations statewide. All qualifying duplicate rows agree on both the FCC census block GEOID and the H3 identifier. Census block IDs validate the input geography. The H3 identifiers determine the plotted geography. The analysis uses no individual point coordinates, does not distribute counts into parts of cells, and does not publish location IDs.

## Why the map uses counts

No matching FCC total of residential-eligible locations by cell was verified. The fiber availability export lists offers and omits locations without a qualifying offer. Counting all rows in the supplied file, or using census households or the union of other provider files, would change the denominator. The [FCC map’s Area Summary](https://help.bdc.fcc.gov/hc/en-us/articles/10467446103579-How-to-Use-the-FCC-s-National-Broadband-Map) supports Census Place summaries and describes their shade as a percentage of units. A place-level unit measure cannot supply the location denominator for a hexagon. The public download portal returned HTTP 403 when accessed from this environment.

A matching, authorized [FCC Location Fabric extract](https://help.bdc.fcc.gov/hc/en-us/articles/10419121200923-How-Entities-Can-Access-the-Location-Fabric) or an FCC aggregate with the complete residential location universe could support a percentage for each cell. Count eligible locations with and without a qualifying offer from the same snapshot, then divide the deduplicated served count by that matching total. Exact municipal percentages would also need authorized point-to-boundary assignment or official municipal totals using the same denominator. A separate unit-based series would need matching unit weights and explicit treatment of multifamily and mixed-use locations.

## How to reproduce

Run from the repository root with Python 3.11 or later. The renderer uses the standard library and the frozen geometry bundle and runs offline.

```sh
python3 scripts/render-gigabit-fiber-map.py \
  ~/Downloads/bdc_27_FibertothePremises_fixed_broadband_J26_22dec2026.zip
```

The renderer writes the standalone SVG, map-only SVG, and cell-count CSV to `public/maps/`. The homepage pairs the map-only SVG with a responsive HTML legend and caption. To refresh the frozen reference geometry for a future map, use [the geometry preparation script](../scripts/prepare-gigabit-map-geometry.py) with an unpacked H3 JS 4.4.0 package stored outside the repository. The script records the public layer URLs, filters, retrieval date, and H3 package version. The publication frame reuses the frozen basemap and regenerates the H3 cell selection for longitude −93.226 to −93.061 and latitude 45.024 to 45.119. The renderer checks that every vertex of the Arden Hills municipal boundary lies inside the frame. Reuse the frozen bundle with SHA-256 `8437ba63e4fb31980c230f108757aa5bd140938f1f8d0956903d838c09656f66` to reproduce this edition.

## Editorial limits

The [FCC defines fixed availability](https://help.bdc.fcc.gov/hc/en-us/articles/5290946484763-Fixed-Broadband-Availability-Data-Overview) as provider-reported service to existing customers or to locations where the provider can perform a standard installation. A location can contain multiple housing units. The map measures reported offers at the June snapshot. It does not measure subscriptions, installation dates, actual speeds or the route of buried fiber. Later permits, construction announcements and completed segments require separate, dated evidence. As checked December 27, 2026, Shoreview listed private installation by [Gateway Fiber](https://www.shoreviewmn.gov/Services/Public-works-projects/Gateway-Fiber) and [Forged Fiber–AT&T](https://www.shoreviewmn.gov/Services/Public-works-projects/ATT-Fiber) as ongoing. Those pages do not establish segment completion dates or address-level service activation.
