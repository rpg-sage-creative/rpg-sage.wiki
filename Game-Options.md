These options are used during [Game Management](./Game-Management).

>  *Note: multiple options can be set at the same time*

<br>

### `crit=""` *(DnD5e and PF2e only)*
***

This sets how Critical Hit damage is calculated.

Valid `crit` values:
- `TIMESTWO` rolls the dice and multiplies the results x2. *(default)*
- `ROLLTWICE` rolls the damage twice and adds the results together.
- `ADDMAX` rolls the dice once and then adds max damage to the result. *(RPG Sage House Rule)*
- `UNSET` uses the crit method inherited from either the Game or the Server.

Examples:
```
sage! game update crit="addmax"
sage! game update crit="unset"
```

<br>

### `dialogType=""`
***

This determines how RPG Sage's dialog posts are handled.

Valid `dialogType` values:
- `EMBED` uses an embed that includes the character's avatar on the right. *(default)*
- `POST` uses a simple message post some screen readers cannot read Discord embeds.
- `UNSET` uses the dialogtype method inherited from either the User, Game, or Server.

Examples:
```
sage! game update dialogtype="post"
sage! game update dialogtype="unset"
```

<br>

### `diceOutput=""`
***

This determines how compact or verbose the dice results are displayed.
Read more about Dice Output [here](./Dice-Output).

Valid `diceOutput` values:
- `XXS`, `XS`, `S`
- `M` *(default)*
- `L`, `XL`, `XXL`
- `ROLLEM` uses the diceoutput method that most closely emulates what Rollem uses.
- `UNSET` uses the diceoutput method inherited from either the Game or the Server.

Examples:
```
sage! game update diceoutput="xxl"
sage! game update diceoutput="rollem"
sage! game update diceoutput="unset"
```

<br>

### `dicePost=""`
***

This determines how RPG Sage posts dice results.

Valid `dicePost` valus:
- `POST` will output dice results in a simple post.
- `EMBED` will output dice results in an embed in a post. *(default)*
- `UNSET` uses the dicepost method inherited from either the Game or the Server.

Examples:
```
sage! game update dicepost="post"
sage! game update dicepost="unset"
```

<br>

### `diceSecret=""`
***

This determines how RPG Sage reacts to dice with the word "secret" in them.

Valid `diceSecret` values:
- `DM` tells Sage to find the first available GM and send the dice results to them as a DM.
- `GM` tells Sage to find a GM channel and send the dice results there. If no GM channel exists, this is treated as DM.
- `HIDE` tells Sage to hide/redact the results using spoiler tags.
- `IGNORE` simply ignores them. *(default)*
- `UNSET` uses the diceSecret method inherited from either the Game or Server.

Examples:
```
sage! game update dicesecret="ignore"
sage! game update dicesecret="unset"
```

<br>

### `diceTo=""`
***

This tells RPG Sage to send the results of any Dice rolled in the Game to the given Channel instead of the Channel they were rolled in. Secret Dice will still adhere to the settings of `diceSecret` (if set) and go to the appropriate GM channel if configured to do so.

Example:
```
sage! game update diceTo=" #Dice-Only "
```

<br>

### `gameSystem=""`
***

This is the Game System, which determines how RPG Sage handles certain features, such as Dice and Search.

Valid `gameSystem` values:
- `CNC` Coyote & Crow
- `DND5E` Dungeons & Dragons 5e
- `E20` Essence 20 system (G.I. Joe, Power Rangers, Transformers, etc.)
- `PF1E` Pathfinder RPG
- `PF2E` Pathfinder 2e
- `QUEST` Quest RPG
- `SF1E` Starfinder
- `VTM5E` Vampire: The Masquerade (5e)
- `NONE` *(default)*

Examples:
```
sage! game update gameSystem="vtm5e"
sage! game update gameSystem="pf2e"
```

<br>

### `gm=""` *(create only)*
***

This adds the User mentioned as a Game Master of the new Game.

Example:
```
sage! game create name="Dragon Saga" gm=" @Randal "
```

<br>

### `ic=""` *(create only)*
***

This adds the Channel referenced as an In-Character Channel of the Game.

Examples:
```
sage! game create name="Dragon Saga" ic=" #dragon-saga-ic "
```

<br>

### `name=""`
***

This sets the name of the Game.

Examples:
```
sage! game create name="Dragon Saga"
sage! game update name="Questbound"
```

<br>

### `ooc=""` *(create only)*
***

This adds the Channel referenced as an Out-of-Character Channel of the Game.

Examples:
```
sage! game create name="Dragon Saga" ooc=" #dragon-saga-ooc "
```

<br>

### `players=""` *(create only)*
***

This adds the Users with the mentioned Role as Players of the Game.

Examples:
```
sage! game create name="Dragon Saga" players=" @DragonSagaPlayers "
```
