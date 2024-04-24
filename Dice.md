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
