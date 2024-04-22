# Character Management - Basics

RPG Sage characters can be as simple or as complex as you wish them to be.

*Users added to the Game as a Game Master can create PCs and NPCs, while Users added to the Game as a Player can only create PCs.*

## Player Character

The most basic character is nothing more than a name used for dialog in a Game, created in a Game Channel with the following:
```
sage! pc create name="Bardok the Brave"
```

Because Sage limits a Player to a single Player Character per Game, the Player is be able to post dialog as Bardok by simply starting their message with `pc::`, for example:
```
pc::Bardok rushes into the room and shouts "For Honor!".
```

## Non-Player Character

Non-Player Characters are created in the same way, but with the `npc` command.
```
sage! npc create name="Dr Evilclaw"
```

Non-Player Character dialog requires the Game Master to include character's name when posting with `npc::`, for example:
```
npc::Dr Evilclaw::"You shall find no honor here, Bardok!"
```
