# Dice

Dice Output options and examples can be found [here](./Dice-Output).

# Dice Basics

### Simple Rolls
```
[1d20]
[1d8]
[3d4]
```

### Rolls w/ Modifiers
```
[1d20 + 4]
[1d8 + 2]
[3d4 + 3]
```

### Rolls w/ Descriptions
```
[1d20 + 4 attack]
[1d8 + 2 damage]
[3d4 + 3 magic missile]
```

### Rolls w/ Multiple Dice Types
```
[1d4 dagger + 1d6 sneak]
[1d8 sword + 1d6 holy]
[2d8 fire + 2d8 ice + 2d8 holy]
```

### Multiple Rolls
```
[6#3d6 stat]
[2#1d20 attack]
[3#1d4 + 1 missile]
```

### Simple Tests
```
[1d20 >= 10]
[1d20 + 5 > 15]
[1d100 < 25]
```

## Dice Groups

### Simple Groups
```
[1d20 attack; 1d8 damage]
[1d20 + 5 attack; 1d8 + 2 slashing]
[1d20 + 2 attack; 1d4 dagger + 2d6 sneak]
```
*(Both sets of dice will be rolled and their results will be listed together.)*

### Tested Groups
```
[1d20 >= 15 attack; 1d8 damage]
[1d20 + 5 >= 10 medicine check; 2d8 healing]
[1d20 > 5 conceal; 1d20 >= 10 attack; 1d4 damage]
```
*(Each test must succeed before the next group is rolled.)*

### Success and Failure
When rolling a test, the output will include an emoji to indicate success or failure.
By default, these are 👍 and 👎.

## Dice Overrides

The Game used to process the Dice and the output used for the results can both be overridden for any dice group.
To do so, you simply need to start your dice with the game or output code you wish to use.

### To override the game engine:
```
[dnd5e 1d20 ac 10 attack]
[pf2e 1d20 dc 10 check]
```

### To override the output used:
```
[xxs 1d20 ac 10 attack]
[xxl 1d20 dc 10 check]
```

### You can override both!
```
[xxs pf2e 1d20 dc 10 check]
[xxl dnd5e 1d20 ac 10 attack]
```

# Random Selection

Another feature of RPG Sage's dice engine is its ability to select items from a list.
This was built mostly to alleviate the GM's constant need to select which PC a baddie targets, but we are sure it has many other uses as well.

> Note: Currently this feature relies on commas to separate the items in the list, so be careful of putting fancy names in your lists!

### Simple Selection
```
[Fighter, Wizard, Rogue]
```

### Multiple Selections
```
[2#Fighter, Wizard, Rogue]
```
*The results will be listed in the order they were selected.*

### Multiple Selections, Sorted
```
[2s#Fighter, Wizard, Rogue]
```
*The results will be sorted alphabetically.*

### Multiple Selections, Unique
```
[2u#Fighter, Wizard, Rogue]
```
*The results will be listed in the order they were selected.*

### Multiple Selections, Secret
```
[gm#Fighter, Wizard, Rogue]
```
*This treats the roll as a "secret" roll and is handled by the channel's or game's settings accordingly.*

> Note: The Multiple, Sorted, Unique, and Secret flags can be mixed and matched in any combination.

# Simple Math

In addition to rolling dice and selecting things from a list, RPG Sage's dice engine can also do simple math that doesn't involve dice.
This is intended to be a simple, but helpful, addition for folks that want or need to do math in their games.

```
[1+2]
[1+2*3]
[1+2(3-8)]
```
