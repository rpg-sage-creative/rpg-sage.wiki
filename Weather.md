
# Weather Generator

RPG Sage has a "weather generator" command for quickly generating weather reports for your RPG Games. The weather report includes: climate, temperature, season, high and low temperatures, cloud cover, precipitation, and wind.

The command accepts up to 4 values: *climate*, *elevation*, *season*, and *export*. If any of the first three are missing, their default value is used (as indicated below; the default Season is based on the current time of year in the Northern Hemisphere).

*This command was inspired by the weather tables in Pathfinder's Ultimate Wilderness.*

Valid Climate Values:
- `Cold`
- `Temperate` *(default)*
- `Tropical`

Valid Elevation Values:
- `SeaLevel`
- `Lowland` *(default)*
- `Highland`

Valid Season Values *(Cold/Temperate Climate)*:
- `Winter`
- `Spring`
- `Summer`
- `Fall`

Valid Season Values *(Tropical Climate)*:
- `Wet`
- `Dry`

Valid Export Values:
- `day`
- `week`
- `month`
- `year`

Examples:
```
sage! weather
sage! weather elevation="highland"
sage! weather season="summer"
sage! weather climate="tropical" season="wet"
sage! weather climate="cold" elevation="sealevel" season="winter"
sage! weather climate="cold" elevation="sealevel" season="winter" export="month"
```

Slash Command:
```
/sage-weather climate: elevation: season:
```

