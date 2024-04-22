# DM

This command will cause RPG Sage to send you a direct message, allowing you to interact with RPG Sage directly instead of in a server.

Slash Command:
```
/sage dm
```

# Dialog

## Posting Dialog in Character

### Game Master

Examples:
```
gm::You enter the cave and hear the lapping of water in the darkness.
```

### Nonplayer Character

Examples:
```
npc::Bob the Blacksmith::**"What do you need fixed today?"**

enemy::Bob the Blacksmith::**"Now I am Evil!"**

ally::Bob the Blacksmith::**"Now I am Friendly!"**
```

### Player Character

Examples:
```
pc::I move forward and kneel before the king.
```

### Companions (Alts, Familiars, Hirelings, too!)

Examples:
```
companion::Squire::**"Yes my lord!"**

alt::I give chase!

familiar::Spike::*howls*

hireling::*fixes my shield*
```

## Editing Dialog

You can edit a dialog message you posted by replying to the message and starting your new content with `edit::`

Example:
```
pc::I yell **"I do surrender!"**
```
*replying to the message posted by the previous command*
```
edit::I yell **"I do NOT surrender!"**
```

## Deleting Dialog

You can delete a dailog message you posted by reacting to it with ❌. A Game Master can delete any message from RPG Sage in a channel in their Game by reacting to it with ❌.

*Note: This emoji can be changed by changing the emoji used for `CommandDelete`.*


# Pinning a Post

You can pin a message in a channel in a Game you are a GM or Player of by reacting to it with 📌. Removing the reaction will unpin the message as long as nobody else has pinned it.

*Note: This emoji can be changed by changing the emoji used for `CommandPin`.*

# Dice

*I don't even know where to begin*

# Importing a Character

This command currently only works with:
- Pathbuilder 2e Export to JSON
- Essence 20 form fillable PDF downloaded from Renegade Game Studios

Slash Command:
```
/sage import pathbuilder2e-id:
/sage import e20-pdf:
```
Options:
```
/sage import pathbuilder2e-id: pin: attach:
/sage import e20-pdf: pin: attach:
```

### pathbuilder2e-id

This value is obtained by using Pathbuilder's Export to JSON option and copying the number given.

### e20-pdf

This value is a url to the pdf you wish to import. It can be a direct url to the file or a url to a discord message containing the pdf as an attachment.

### pin

If this value is set to `true` then the imported character will be pinned in the channel.

### attach

If this value is set to `true` then the imported character will be attached as a markdown formatted .txt file instead of being posted as an interactive character sheet.

# Importing a Map

RPG Sage has the ability to render maps and allow GMs and Players to move tokens on that map. The images must be publicly available on the internet via url (http/https). You can build a map at https://rpgsage.io/maps/ and export the file needed to import your map. By posting that file as an attachment, RPG Sage will attempt to import and render your map.

## Selecting / Moving Tokens

By clicking on the button that looks like a person, you can cycle through your tokens to select the one you wantto move. While Game Masters can select any token, Players can only select those assigned to them (generally their PC and companions).

### Moving Tokens by Click

Once you have your token selected, you can click on one of the direction arrows to move your token one square in that direction.

### Moving Tokens by Posting Compass Directions

This command allows you to move your token more than one square at a time. The compass directions are read from brackets, in order, separated by spaces. Before moving your token, you will get a confirmation prompt that lists movement by using arrows to point in the directions you indicated.

Valid Compass Direction Values:
- `NW`, `N`, `NE`, `W`, `E`, `SW`, `S`, `SE`

Arrow Character Equivalents:
- ↖, ⬆, ↗, ⬅, ➡, ↙, ⬇, ↘

Movement Examples:
```
sage! map move [S S S SE]
sage! map move [N NE E NE E]
```

## Other Map Functions

### Auras

Tokens can have auras attached to them. Only one aura per token can be selected at a time. You toggle your active token by clicking the yellow circle button.

### Deleting Images/Tokens

Game Masters can delete an image or token by selecting it and then clicking the red X button.

### Terrain

Game Masters can move terrain layer images in much the same way you move tokens. They must first select the active terrain image/tile by clicking on the mountain button until they select the tile they want to move/delete.

### Z-Index

Game Masters can move the z-index (the order images/tokens render from top to bottom) with the up/down arrows on the right.

# Weather

RPG Sage has a "weather generator" command for quickly generating weather reports for your RPG Games. The weather report includes: climate, temperature, season, high and low temperatures, cloud cover, precipitation, and wind.

The command accepts up to 3 values: *climate*, *elevation*, and *season*. If any of the three are missing their default value is used (as indicated below; the default Season is based on the current time of year in the Northern Hemisphere).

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

Examples:
```
sage! weather
sage! weather highland
sage! weather summer
sage! weather tropical wet
sage! weather cold sealevel winter
```

Slash Command:
```
/sage weather climate: elevation: season:
```

