[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Character Management](./Character-Management), [Character Options](./Character-Options), [Custom Sheet Templates](./Custom-Sheet-Templates.md), [Manual Stats](./Manual-Stats), [Pathbuilder Stats](./Pathbuilder-Stats), [Stats in Dice](./Using-Stats-in-Dice-Rolls.md)

# Pathbuilder Stats

When using a linked [Pathbuilder2e import](./Character-Management#pathbuilder2e-import) (detailed [here](./Character-Management#importing-characters)), you can get a bunch of info. Some of it is direct from the imported character, some from the sheet, and some you can manually set/override.
## Stats and Prefixes

When using most stats, such as Perception, lores, saving throws, and skills ... referencing the name will return the total modifier (which should include level, proficiency, and stat mods). If you want other info, you can use the following prefixes to: `dc`, `ext`,  `label`,  `labeled`, `mod`,  `p`, `prof`, `proficiency`

<br>

### `dc`
***

*(adds 10 to the modifier)*

Example: for a character with +12 Reflex
```
[1d20 dc {char::dc.reflex}]
```
... becomes ...
```
[1d20 dc 22]
```

<br>

### `ext`
***

*(extended breakdown of stat, level and proficiency)*

Example: for a level 3 character trained in Medicine (+3 Wis)
```
[1d20 + {char::ext.medicine}]
```
... becomes ...
```
[1d20 + Medicine +3 Wis +3 Lvl +2 Trained ]
```

<br>

### `label`
***

*(shortened proficiency description)*

Example: for a character Trained in Medicine
```
[1d20 {char::label.medicine}]
```
... becomes ...
```
[1d20 Medicine (T) ]
```

<br>

### `labeled`
***

*(basic modifier followed by shortened proficiency description)*

Example: for a level 3 character trained in Medicine (+3 Wis)
```
[1d20 {char::labeled.medicine}]
```
... becomes ...
```
[1d20 +8 Medicine (T) ]
```

<br>

### `mod`
***

*(basic modifier to a roll for skills, lores, and saving throws; redundant in most cases)*

Example: for a level 3 character trained in Medicine (+3 Wis)
```
[1d20 + {char::mod.medicine}]
```
...same as...
```
[1d20 + {char::medicine}]
```
... becomes ...
```
[1d20 + 8]
```

<br>

### `p`
***

*(just the first letter of the proficiency rank description)*

Example: for a character trained in Medicine
```
[1d20 {char::p.medicine}]
```
... becomes ...
```
[1d20 (T)]
```

<br>

### `prof`
***

*(uses only the proficiency modifier)*

Example: for a character trained in Medicine
```
[1d20 + {char::prof.medicine}]
```
... becomes ...
```
[1d20 + 2]
```

<br>

### `proficiency`
***

*(returns the string value of the proficiency for descriptions)*

Example: for a level 3 character trained in Medicine (+3 Wis)
```
[1d20 + {char::medicine} Medicine ({char::proficiency.medicine})]
```
... becomes ...
```
[1d20 + 8 Medicine (Trained)]
```

<br>

## Saving Throws

Saving throws can be accessed by their name to get the total modifier or using prefixes as outlined above.

Fortitude
- `fortitude` or `fort`

Reflex
- `reflex` or `ref`

Will
- `will`

<br>

## Attribute Scores

Attribute scores work a little differently than the other stats. The value returned for the unabbreviated attribute is the full score (`3 - 18`), while `mod` and `dc` etc are based on on the modifier (`±4`). That is, you can access an full attribute score only with its full name.

> [!NOTE]
> Before the remaster, an 'attribute score' was referred to as an 'ability score'. In some cases, the previous terminology may still be used.


Basic Example using Strength 14
```
[1d20 + {char::strength}]
```
... becomes ...
```
[1d20 + 14]
```

<br>

`mod` Example using Strength 14
```
[1d20 + {char::mod.Strength}]
```
... same as ...
```
[1d20 + {char::str}]
```
... becomes ...
```
[1d20 + 2]
```

<br>

`dc` Example using Strength 14
```
[1d20 dc {char::dc.str}]
```
... becomes ...
```
[1d20 dc 12]
```
*that is*, `10` plus the `mod` value `2`.

## Extended Pathbuilder Stats

Beyond the basics of Perception, Saving Throws (Fortitude, Reflex, Will), Attribute Scores (Str, Dex, Con, Int, Will, Cha), and all the skill and lore options, you can also access the following "stats". Please note that while you can access these values by name, currently the prefix options for these will not "math" correctly *(as of v1.6.1)*.

Class DC
- `classDC`
This functions much like all other proficiencies, in that you can access parts using the prefixes: `prof`, `mod`, `proficiency`, etc.
> [!NOTE]
> The key difference is that without a prefix you will get the DC value (that is, 10 + level + key attribute modifier + proficiency modifier). This is a rare case where it *is* necessary to use `mod` if you want use to modifier in rolls.

Casting Proficiency Modifiers
- `castingArcane`
- `castingDivine`
- `castingOccult`
- `castingPrimal`
- `casting`  *(highest of the 4 previous casting stats)*

Armor Proficiency Modifiers
- `heavy`
- `medium`
- `light`
- `unarmored`

Weapon Proficiency Modifiers
- `advanced`
- `martial`
- `simple`
- `unarmed`

## Other Character Sheet Info Available in Dice

`name`
<br>
The name of the character. *(For all you macro junkies out there.)*

<br>

`activeExploration`
<br>
The exploration mode, as set by the character sheet dropdown.

<br>

`initSkill`
<br>
The name of the skill used for initiative, as set by the character sheet dropdown.

<br>

`level`
<br>The character's level

<br>

`maxHp`
<br>
The character's Max HP

<br>

`ac`
<br>
The character's total AC

<br>

`prof.ac`
<br>
just the proficiency bonus for `ac`

<br>

## Derived Stats

`cantrip.rank`
<br>
The rank cantrips and focus spells will be heightened to; equivalent to ½ `level` rounded up

`conditions`
<br>
This derived stat is created by checking the character for all known conditions and then listing them as a comma separated list. Conditions that cause other conditions (such as prone causing off-guard) will include the other conditions in parentheses.
> Toggled conditions (such as prone) are set as on/off by using the increment updater format of `prone++` or `prone--`. Valued conditions (such as dying) are set with their numerical value and can be set like any other numerical stat using `=`, `+=`, `-=`, `++`, or `--`

`dc.XYZ`
<br>
This gets the value for `XYZ` and then adds 10 to it.

`ogac`
<br>
This is the off-guard AC, calculated by getting the `ac` value and subtracting 2.
