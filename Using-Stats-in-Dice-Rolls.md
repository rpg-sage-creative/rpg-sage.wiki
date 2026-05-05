[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Character Management](./Character-Management), [Character Options](./Character-Options), [Custom Sheet Templates](./Custom-Sheet-Templates.md), [Manual Stats](./Manual-Stats), [Pathbuilder Stats](./Pathbuilder-Stats), [Stats in Dice](./Using-Stats-in-Dice-Rolls.md)

# Using Stats in Dice Rolls
`[1d20 + {character::statkey:default}]`

`character`
> The character you are trying to get the stat for

`statkey`
> The "key", or "name" that the stat is stored as in the character data

`default`
> *(optional)* a default value to use if one is not found

## Character
You can refer to a character with one of the following:

name
> Looks up the character by name.
<br>If the name has spaces, must be quoted, as in: `{"bob the wizard"::level}`

alias
> Looks up the character by alias.
<br>*Can be quoted, but please avoid spaces in aliases*

`pc`
> grabs your pc

`alt`
> grabs your PC's first companion

### Character Notes
If you are using a Sage Game the character must exist in the game, otherwise you can only use your own characters.

## Stat Key
Refers to the stat/data you are trying to grab. Examples:
- `level`
- `ac`
- `hp`
- `hp.max`

## Default Value
If the value isn't found, your `{char::stat}` will show up in your roll as part of the description. Setting a default value of 0 will avoid that. Ex: `{char::stat:0}`