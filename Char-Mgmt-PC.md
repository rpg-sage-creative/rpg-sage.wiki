# Player Character Management

These commands let a Player or Game Master manage a Player Character.

## Basic Player Character Details

These details are used for Dialog.

Create a new Player Character
```
sage! pc create name="Bardok the Brave" optionKey="optionValue"
```

View Player Character Details
```
sage! pc details name="Bardok the Brave"
```

Update Player Character Details
```
sage! pc update name="Bardok the Brave" optionKey="optionValue"
```

Rename Player Character
```
sage! pc update oldname="Bardok the Brave" newname="Bardok the Bold"
```

Delete Player Character
```
sage! pc delete name="Bardok the Brave"
```

<br>

***

### Player Character Options

*(multiple options can be set at the same time)*

`alias=""`
<br>Allows access to the character with a shorter name.

`avatar=""`
<br>The url to the image posted inside embedded dialog posts.

`color=""`
<br>The hexidecimal value (`#FF00AA`) color to make the embbeded dialog box.

`token=""`
<br>The url to the image posted to the left of the name in the Discord channel.

<br>

## Player Character Stats

Character stats are available in dice and macros.

Set Player Character stats
```
sage! pc stats name="Bardok the Brave" statKey="statValue"
```

Unset Player Character stats
```
sage! pc stats name="Bardok the Brave" statKey=""
```

*(multiple stats can be set/unset at the same time)*

### Player Character Stat Keys

Stat keys can only have letters, numbers and periods.

Common stats examples:
```
sage! pc stats name="Bardok" level="2"
sage! pc stats name="Bardok" hp="10" maxHp="20"
sage! pc stats name="Bardok" mod.dex="+3" dexterity="16"
sage! pc stats name="Bardok" prof.Stealth="+2" proficiency.Stealth="Trained"
```
