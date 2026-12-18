# Unwrapped World

A digital scratch map. Countries start under gold foil: rub or tap to scratch them off, then tap regions one by one and pin the cities, restaurants and sights you visited.

Live at **https://unwrapped.world**

## What's here

| File | What it is |
|---|---|
| `index.html` | The whole app: map, scratching, journal, stats, export |
| `countries.json` | Country outlines (Natural Earth 1:50m, TopoJSON) |
| `regions.json` | States and provinces (Natural Earth 1:10m admin-1, simplified, ISO 3166-2 codes) |
| `meta.json` | Country names, continents, areas, UN membership |
| `cities.json` | Cities with 15,000+ people (GeoNames), with their region |
| `towns.json` | Smaller towns (GeoNames), loaded on first search |

## Data model

Three record types, one row each: **places** (name, category, lon/lat, country, city), **visits** (level: country / region / city / place, date with precision, time, rating, notes, trip) and **trips**. Countries and regions you've visited are worked out from visits, never stored twice. For now records are saved in the browser; export and import GeoJSON or CSV from Journal → Data.

## Credits

Map data © [Natural Earth](https://www.naturalearthdata.com/) (public domain) · places © [GeoNames](https://www.geonames.org/) (CC BY 4.0) · rendering by [MapLibre GL JS](https://maplibre.org/).
