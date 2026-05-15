[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Character Management](./Character-Management), [Character Options](./Character-Options), [Custom Sheet Templates](./Custom-Sheet-Templates.md), [Manual Stats](./Manual-Stats), [Pathbuilder Stats](./Pathbuilder-Stats), [Stats in Dice](./Using-Stats-in-Dice-Rolls.md)

# Character Management

These commands allow you to create, manage, and delete Characters.
Some of these commands function return slightly different results when used within a Game than they do when used outside a Game.
*"Used within a Game" simply means the command was used in a Channel that belongs to a Game.*

Player Characters (aka PCs) and their Companions can be created inside or outside of a Game.
Once created, though, PCs in Games cannot be used outside their Game of origin and PCs outside of Games cannot be used in a Game.
Non-Player Characters (aka NPCs) and their Minions can only be created inside a Game, and only by a Game Master.
Once created, they only exist and can only be used within that Game.
Inside a Game, there is a special built-in NPC called "Game Master" that can be configured as if it were an NPC.

> These commands differ in name to distinguish what you are managing (`pc`, `npc`, `companion`, `minion`, and `gm`) but they function the same otherwise.

## Character Lifecycle

These commands are used to create, view, update, and delete a Character.

### Create a Character
***

Creating a Character requires a `name`.
If you are creating a Companion or Minion, it also requires a `charName` to identify the parent character.
All other settings are optional and are set using the argument format of `option="value"`.
Character Options are detailed [here](./Character-Options).

Examples:
```
sage! pc create name="Bob the Fighter"
sage! companion create charName="Bob the Fighter" name="Stan the Squire"
sage! npc create name="Gobbo the Goblin"
sage! minion create charName="Gobbo the Goblin" name="Sluggo"
```

### View Character Details
***

This command displays information about the named Character.
This information includes `name`, `alias`, Player (for PCs/Companions), Companions/Minions, `color`, Auto Dialog channels, and stats (if any).
Players in a Game can only get details on their own PC/Companions.
Game Masters can get details on all Characters in the Game.

Examples:
```
sage! pc details name="Bob the Fighter"
sage! companion details charname="Bob the Fighter" name="Stan the Squire"
sage! npc details name="Gobbo the Goblin"
sage! minion details charName="Gobbo the Goblin" name="Sluggo"
```

*Note: In a Game, where a Player has only 1 PC, they do not have to provide the name when viewing their PC's details.*

Examples:
```
sage! pc details
sage! companion details name="Stan the Squire"
```

### Update a Character
***

This command allows you to change the named Character's settings.
Much like creating a Character, you only need to include the settings you want to change.
Character Options are detailed [here](./Character-Options).

Examples:
```
sage! pc update name="Bob the Fighter" color="#01AB99"
sage! npc update name="Gobbo the Goblin" alias="GG"
```

*Note: In a Game, where a Player has only 1 PC, they do not have to provide the name when updating their PC. Similarly, GMs do not have to include the name when updating the GM Character.*

Example:
```
sage! pc update alias="BoB"
sage! gm update newName="Dragon Master"
```

### Assign a Character to a Player
***

The `newUser` option allows a GM to reassign a Character to a different Player.
It can be a User Mention or the full ID of a User.
*Note: If using a User Mention, it is best to add a space after the first `"` and before the `@`.*

Examples:
```
sage! pc update name="Mal" newUser=" @Randal "
sage! pc update name="Mal" newUser="253330271678627841"
```


### Delete a Character
***

This command lets you delete the named Character.
***This deletes them forever and cannot be undone.***

Examples:
```
sage! companion delete charName="Bob the Fighter" name="Stan the Squire"
sage! pc delete name="Bob the Fighter"
sage! npc delete name="Gobbo the Goblin"
```

## Character Auto Dialog

These commands allow you to turn Auto Dialog on and off.

### Auto Dialog On

This command turns Auto Dialog *on*.
- If the command is for PC and no PC is given then the primary PC is used.
- If no channel is given then the current channel is used.
  - You can specify more than one Channel.
- You can specify `dialogPostType=` if you wish.
  - `Post`
  - `Embed`

Primary PC in current channel:
```
sage! pc auto on
sage! pc auto on dialogPostType="Post"
```

Primary PC in specific channel(s):
```
sage! pc auto on #main-ic
sage! pc auto on #main-ic #hero-campfire
sage! pc auto on #main-ic dialogPostType="Post"
```

Specific PC in current channel:
```
sage! pc auto on name="Wiz Bob"
sage! pc auto on name="Wiz Bob" dialogPostType="Post"
```

Specific PC in specific channel(s):
```
sage! pc auto on name="Wiz Bob" #main-ic
sage! pc auto on name="Wiz Bob" #main-ic #hero-campfire
sage! pc auto on name="Wiz Bob" #main-ic dialogPostType="Post"
```

GM and NPC examples:
```
sage! gm auto on
sage! gm auto on #main-ic #lore-dump

sage! npc auto on name="Gobbo the Goblin"
sage! npc auto on name="Gobbo the Goblin" #goblin-campfire
```

> NOTE: The `embed` option uses Discord embeds to show your content, but RPG Sage has no way of knowing if you have embeds turned on or off! If you plan on using embeds, you will need to ensure they are turned on in your Discord settings. As of this edit, they are in Settings > Chat > Embeds and Link Previews.

### Auto Dialog Off

This command turns Auto Dialog *off*.
- If the command is for PC and no PC is given, then the primary PC is used.
- If no channel is given, then the current channel is used.
  - You can specify more than one Channel.

Primary PC in current channel:
```
sage! pc auto off
```

Primary PC in specific channel(s):
```
sage! pc auto off #main-ic
sage! pc auto off #main-ic #hero-campfire
```

Specific PC in current channel:
```
sage! pc auto off name="Wiz Bob"
```

Specific PC in specific channel(s):
```
sage! pc auto off name="Wiz Bob" #main-ic
sage! pc auto off name="Wiz Bob" #main-ic #hero-campfire
```
Current Channel Examples:
```
sage! pc auto off
sage! pc auto off name="Wiz Bob"

sage! gm auto off

sage! npc auto off name="Gobbo the Goblin"
```

GM and NPC examples:
```
sage! gm auto off
sage! gm auto off #main-ic #lore-dump

sage! npc auto off name="Gobbo the Goblin"
sage! npc auto off name="Gobbo the Goblin" #goblin-campfire
```

### Auto Dialog For Player as GM

To help GMs setup a Game, or assist with users less familiar with RPG Sage, it is possible for a GM to setup auto dialog (on or off) for a player.

GM setting up a Player's PC:
```
sage! pc auto on  name="Wiz Bob" user=" @User " #main-ic
sage! pc auto off name="Wiz Bob" user=" @User " #main-ic
```
> It is recommended that you use quotes and spaces for user to ensure that Discord creates a proper mention of the user.


## Character Stats

In addition to the basic settings, you can track stats and other information on your Character using the Update command.
Manual Stats are detailed [here](./Manual-Stats).

Examples:
```
sage! pc update name="Bob the Fighter" init="+1"
sage! pc update name="Bob the Fighter" conditions="unconscious"
```

***

## Importing Characters

In addition to creating your characters stats manually, you might be able to import your character.
Currently, this feature is in early stages and limited in what you can import, but it will continue to expand over time.

Slash Command:

The Slash Command only supports Pathbuilder2e and Essence 20 form fillable PDFs:
<a name="pathbuilder2e-import"></a>
#### [Pathbuilder 2e](https://pathbuilder2e.com/?referer=rpg-sage) JSON Export
- ☰ » Export Character
- Export to JSON File
- *Note the JSON `ID`*
```
/sage-import pathbuilder-2e id:
```
Options:
```
/sage-import pathbuilder-2e id: pin: attach:
```
> [!TIP]
> [Starbuilder 2e](https://starbuilder2e.com/app.html?referer=rpg-sage) uses the same JSON ID system as Pathbuilder2e for Starfinder 2e PCs

#### Essence 20 PDF
- Essence 20 form fillable PDF downloaded from Renegade Game Studios
```
/sage-import essence20 pdf:
```
Options:
```
/sage-import essence20 pdf: pin: attach:
```
<a name="optional-import-parameters"></a>
> [!NOTE]
> `pin` *(optional)*
> <br>
> If this value is set to `true` then the imported character will be pinned in the channel.
>
> `attach` *(optional)*
> <br>
> If this value is set to `true` then the imported character will be attached as a markdown formatted .txt file instead of being posted as an interactive character sheet.

<a name="pathmuncher-import"></a><a name="pathmuncher"></a>
#### Pathmuncher JSON Files
- <a name="hephaistos2e-import"></a>[Hephaistos 2e](https://sf2e.hephaistos.online/?referer=rpg-sage)
  - &DownArrowBar; (save) » **{ }** Pathmuncher
  - *download and save the `.json` file*
- Any Apps supporting Pathmuncher JSON exports
- Saved Pathbuilder2e/Starbuilder2e JSON files

Type the following, uploading the downloaded file in the same post:
```
sage!import pathbuilder-2e
```
Including options:
```
sage!import pathbuilder-2e pin= attach=
```
> [!NOTE]
> `pin=` & `attach=` are [optional import parameters](#optional-import-parameters).

#### Starfinder 2e PDFs from Demiplane
- <a name="demiplane-sf2e-import"></a>Starfinder 2e PCs via Demiplane form fillable PDF download
> [!WARNING]
> This command was provided as a temporary solution & may be subject to change.

Type the following, uploading the downloaded file in the same post:
```
sage!import sf2e
```
Including options:
```
sage!import sf2e pin= attach=
```
> [!NOTE]
> Again `pin=` & `attach=` are [optional import parameters](#optional-import-parameters).


### Reimporting Characters

You can update an imported character sheet by replying to it with the id or pdf you wish to replace it with.

Pathbuilder 2e Example: <a name="pathbuilder2e-reimport"></a>

```
sage! reimport id="123456"
```
Essence 20 Example: <a name="essence20-reimport"></a>

```
sage! reimport pdf="https://url_to_updated_character.pdf"
```

Uploaded Files Example:<a name="upload-reimport"></a>

Type the following, uploading the downloaded file with updates in the same post:
```
sage! reimport
```
> [!TIP]
> Don't forget to start off by replying to the original CharSheet first!

### Exporting Characters as TSV

You can export a single character or a group of characters to TSV.
For more info on importing characters from TSV, see [Bulk Import via TSV](./Bulk-Import-via-TSV)

To export a single PC or NPC, use:
```
sage! pc export name=""
sage! npc export name=""
```
*the name argument can also be their alias*

To export all PCs or NPCs of a Game:
```
sage! pc export
sage! npc export
```

### Link to Character Sheet

Once you have imported a character, you can turn on a link in character dialog back to the post containing the imported character sheet, or turn it off again.
```
sage! pc update name="Bob the Fighter" sheeturl=on
sage! pc update name="Bob the Fighter" sheeturl=off
```
> [!NOTE]
> When it is turned on, the link will appear as small emoji will at the end of each dialog post/embed looking something like this: [✎](#link-to-character-sheet)

***

## Character Lists

These commands allow you to list characters of the given type.

### Player Character Lists

When used in a Game, this lists all the PCs in the Game.
Otherwise, it lists all of your non-Game PCs.

Example:
```
sage! pc list
```

### Companion Lists

This lists the Companions of the named Player Character.

Example:
```
sage! companion list charName="Bob the Fighter"
```

### Non-Player Character Lists

When used in a Game, this lists all the NPCs in the Game, and is usable only by the Game Master.

Example:
```
sage! npc list
```

### Minion Lists

This lists the Minions of the named Non-Player Character.

Example:
```
sage! minion list charName="Gobbo the Goblin"
```
