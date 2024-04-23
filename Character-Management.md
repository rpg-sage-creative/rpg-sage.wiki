# Character Management

These commands allow you to create, manage, and delete Characters.
Some of these commands function return slightly different results when used within a Game than they do when used outside a Game.
*"Used within a Game" simply means the command was used in a Channel that belongs to a Game.*

Player Characters (aka PCs) and their Companions can be created inside or outside of a Game.
Once created, though, PCs in Games cannot be used outside their Game of origin and PCs outside of Games cannot be used in a Game.
Non-Player Characters (aka NPCs) and their Minions can only be created inside a Game, and only by a Game Master.
Once created, they only exist and can only be used within that Game.

> These commands differ in name to distinguish what you are managing (`pc`, `npc`, `companion`, `minion`) but they function the same otherwise.

## Character Lifecycle

These commands are used to create, view, update, and delete a Character.

### Create a Character

Creating a Character requires a `name`.
If you are creating a Companion or Minioni, it also requires a `charName` to identify the parent character.
All other settings are optional and are set using teh argument format of `setting="value"`.
Character Options are detailed [here](./Character-Options).