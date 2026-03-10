
# Pathfinder / Starfinder

These commands are for Paizo's Pathfinder and Starfinder Games.

## Coin Counter

RPG Sage has a basic understanding of adding and subtracting Pathfinder game currency (copper, silver, gold, platinum).

Example:
```
sage! 3,000cp +100sp +9cp +200gp -1,000sp
```

## Calendar Commands

These commands involve the calendar and dates of Pathfinder and Starfinder

### Calendar

This command lists information about the calendars used in Pathfinder and Starfinder, such as names of days and months and number of days in each month.

Example:
```
sage! finder calendar
```

Slash Command:
```
/sage-finder calendar
```

### Date

This command accepts a date (YYYY-MM-DD) and returns that date as it would be on Golarion in Pathfinder and Absalom Station in Starfinder. If a point of origin is given, then the dates will be relative to that location's calendar instead of being based off the Earth calendar.

Valid origin values:
- `Earth`
- `Golarion`
- `Absalom Station`

Examples:
```
sage! finder date date="1980-01-31"
sage! finder date date="4300-03-01" origin="Golarion"
sage! finder date date="0427-01-01" origin="Absalom Station"
```
*Notes: Year must be 4 digits, including a leading zero for some years if needed.*

Slash Command:
```
/sage-finder date
```

### Today

A shortcut for the `date` command above that uses the current date.

Example:
```
sage! finder today
```
*Notes: Date used is from Pacific timezone*

## Character / Starting Wealth

This command lets you select which game, edition, and level you want to look at.
It will then provide you the expected wealth for a character starting at that level.

```
sage! character wealth
sage! starting wealth
```
*We offer both command options as a convenience for those that mix the two phrases up (like us).*

## Difficulty Classes

This command lists difficulty classes. Choose Simple, By Level, or By Spell Rank to get your DCs, optionally selecting more specific options as needed.

Because Pathfinder 2e and Starfinder 2e share DC mechanics, we have one command with multiple ways to use it:
```
sage! pf2e dcs
sage! sf2e dcs
sage! p20 dcs
```

Slash Command:
```
/sage-pf2e dcs
```

## Earn Income

This command provides you with all the choices you need to roll an Earn Income check. It defaults to Task Level, but you can set a Character Level and RPG Sage will use Task Level = Character Level - 2. The default display simply shows your possible results, but toggling the Verbose/Compact button will also display the text associated with each result. You can preset your system, task or character level, proficiency, and modifier using `key="value"` command options.

Examples:
```
sage! earn income
sage! earn income taskLevel="5"
sage! earn income charLevel="15"
sage! earn income game="sf2e" charLevel="4" proficiency="expert" modifier="+10"
```

## Encounter Builder *(2e only)*

This command lets you set your party level and size and then shows you your encounter budget.
Once you add creatures and hazards it will show you your total XP and threat level.
```
sage! encounter builder
```

## Find / Search

These commands will search content loaded by RPG Sage as well as Archives of Nethys and return the top 10 hits (as well as a count of total hits). Results that RPG Sage can display directly in the channel will hae a numeric emoji that you can react with to see the item. Results that have an AoN url will have an AoN Icon as well as a link to the page with the results. There will also be a link at the bottom of the list that takes you to the AoN search page with your query loaded so that you can see the full results.

*Note: This command only works in channels set to use one of the PF/SF games. PF1e has been disabled due to speed/timeout issues.*

### Find

The Find command only searches item names. It was meant to be a quick way to load an item, like a spell, that you know the name of. If your search returns only one item with an exact name match, RPG Sage will skip the results list and show the item.

Find Examples:
```
sage?! telekinetic projectile
sage?! shortsword
```

### Search

The Search command searches item names as well as content.

Search Examples:
```
sage? dying
sage? recovery
sage? orc ax
sage? magic missile staff
```
