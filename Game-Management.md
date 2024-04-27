# Game Management

These commands let a Server Owner, "SageAdmin", or "Game Admin" manage games.
Once a user is added to a Game as a Game Master, they are allowed to manage their own game.

## Game Lifecycle

These commands are used to create, view, update, and archive a Game.

### Create a Game
***

Creating a Game requires a `name`.
If a channel is not provided, the current channel will be added to the game.
All other settings are optional and are set using the argument format of `setting="value"`.
Game Options are detailed [here](./Game-Options).

Example:
```
sage! game create name="Dragon Saga: Questbound!"
sage! game create name="Dragon Saga" game="dnd5e"
sage! game create name="Questbound!" game="pf2e" dicesecret="gm"
sage! game create name="Questbound, 2e!" game="pf2e" ic=" #qb-2e-ic " ooc=" #qb-2e-ooc " gm=" @Randal " players=" @QuestboundPlayers "
```

### View Game Details
***

This command displays information about the Game the current channel is a part of.
It lists things like the Game's name, channels (and their types), and the users in the Game.
Users are listed as either Game Masters or Players (and PCs are listed if a Player has one).

Example:
```
sage! game details
```

### Update a Game
***

This command allows you to change a Game's settings.
Much like creating a Game, you only need to include the settings you want to change.
You are also able to `unset` a setting to return it to the default.
Game Options are detailed [here](./Game-Options).

Examples:
```
sage! game update name="Oops, all bards!"
sage! game update game="pf2e" dicesecret="unset"
```

### Archive a Game
***

This command lets you archive a Game.
Archiving a Game tells RPG Sage that you are done with the Game, but it does not delete the Game from the system.
This frees up the channels to be used for other Games, but keeps the information about the Game for later reference.

Example:
```
sage! game archive
```

## Channels

These commands are used to add or remove a Channel.

### Add a Channel
***

This command allows you to add a Channel to a Game.
You should see the 👍 if successful, or 👎 if not.
You may set the Channel's type and other options at the same time.
Channel Options are detailed [here](./Channel-Options).

Examples:
```
sage! channel add #gm-only type="gm"
sage! channel add #player-chat type="ooc" dicesecret="gm"
```

### Remove a Channel
***

This command removes the referenced Channel(s) from its current Game.
You should see the 👍 if successful, or 👎 if not.

Examples:
```
sage! channel remove #player-chat
sage! channel remove #player-chat #peanut-gallery
```

## Game Masters

These commands let you add or remove Game Masters.

### Add a Game Master
***

This command adds the referenced Users to the current Game as Game Masters.
You should see the 👍 if successful, or 👎 if not.

Examples:
```
sage! gm add @forever-gm
sage! gm add @dunge @onmaster
```

### Remove a Game Master
***

This command removes the mentioned Game Master(s) from the current Game.
You should see the 👍 if successful, or 👎 if not.

Examples:
```
sage! gm remove @forever-gm
sage! gm remove @dunge @onmaster
```

## Players

These commands let you add or remove Players.

### Add a Player
***

This command adds the referenced Users to the current Game as Players.
You should see the 👍 if successful, or 👎 if not.

Examples:
```
sage! player add @bob-villa
sage! player add @ren @stimpy
```

### Remove a Player
***

This command removes the mentioned Player(s)from the current Game.
You should see the 👍 if successful, or 👎 if not.

Examples:
```
sage! player remove @bob-villa
sage! player remove @ren @stimpy
```

## Characters

When Character Management commands are used within a Game, they only affect characters within that Game.
Characters created in a Game cannot be accessed outside that Game.
Characters created outside a Game cannot be accessed from within one.
*"Used within a Game" simply means the command was used in a Channel that belongs to a Game.*
You can read about Character Management [here](./Character-Management).


## Dice Notifications *(aka Pings)*

By default, RPG Sage will ping *(@Mention you)* when it responds to your dice commands. If you wish, you can toggle this notification on or off.

Example:
```
sage! game toggle dice ping
```

<br>

### Game Management Notes
***

These commands do not work in an IC (in-character) channel, as those channels are designed to avoid clutter by only responding to Dialog and Dice commands.