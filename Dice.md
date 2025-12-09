[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Dice Command](./Dice), [Dice Output](./Dice-Output), [Dice by Game System](./Dice-by-Game-System), [Dice Macros](./Dice-Macros)

# Dice Basics

RPG Sage offers the ability to simulate rolling dice using random number generation.
The basic structure of a die roll requires dice in the `XdY` format inside square brackets `[]`.
When RPG Sage finds a message from you that includes dice, it will generate the required numbers and the post the results of your rolls.
By default, these results are posted in the same channel you rolled them in, but that can be changed by your GM or admin.
When you are posting dialog in character, dice inside your dialog are read and posted after your dialog post.
If you wish to have the dice results inside your dialog, then you can use double brackets `[[]]` to tell RPG Sage to put the results in the dialog post (this is the "inline" option).

### Table of Contents
- [Dice Basics](./Dice#dice-basics)
- [Dice Tests](./Dice#dice-tests)
- [Dice Groups](./Dice#dice-groups)
- [Dice Overrides](./Dice#dice-basics)
- [Dice Manipulation](./Dice#dice-manipulation)
  - [Drop / Keep](./Dice#drop--keep)
  - [Fixed Results](./Dice#fixed-results)
  - [No Sort](./Dice#no-sort)
- [Table Roller](./Dice#table-roller)
- [Random Selection](./Dice#random-selection)
- [Simple Math](./Dice#simple-math)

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
[1d20 + 7 secret stealth]
```

> Note: Any Dice with the word "secret" (with or without quotes) in the description will be flagged by RPG Sage. If the Channel or Game has rules on how to treat "secret" rolls, then this flagged "secret" roll will be processed accordingly.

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

<br>

# Dice Tests

RPG Sage can test your dice results for 5 conditions:
- `=` equal to
- `>` greater than
- `>=` greater than or equal to
- `<` less than
- `<=` less than or equal to

Examples:
```
[1d2 = 1]
[1d20 > 10]
[1d20 >= 11]
[1d20 + 5 < 15]
[1d100 <= 25]
```

Because it can be annoying trying to find the `=`, `>`, `<` characters on mobile keyboards, RPG Sage will allow the following text equivalents:
|Test|Text Equivalent|
|---|---|
|`=`|`eq`|
|`>`|`gt`|
|`>=`|`gteq` or `gte`|
|`<`|`lt`|
|`<=`|`lteq` or `lte`|

Examples:
```
[1d2 eq 1]
[1d20 gt 10]
[1d20 gteq 11]
[1d20 + 5 lt 15]
[1d100 lteq 25]
```

### Success and Failure

When rolling a test, the output will include an emoji to indicate success or failure.
By default, these are 👍 and 👎.

<br>

# Dice Groups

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

<br>

# Dice Overrides

Because you can set different Dice options at different levels (Server, Game, Channel), RPG Sage has the ability to override these settings as you roll.

### Game System Examples:
```
[dnd5e 1d20 ac 10 attack]
[pf2e 1d20 dc 10 check]
```
You can read more about Dice options by Game System [here](./Dice-by-Game-System).

### Dice Output Examples:
```
[xxs 1d20 ac 10 attack]
[xxl 1d20 dc 10 check]
```
You can read more about Dice options by Dice Output [here](./Dice-Output).

### Combination Examples:
```
[pf2e xxs 1d20 dc 10 check]
[dnd5e xxl 1d20 ac 10 attack]
```

<br>

# Dice Manipulation

RPG Sage has many ways you can modify or manipulate the dice you roll.

## Drop / Keep

This feature allows you to ***d***rop or ***k***eep the rolls that are the ***h***ighest or ***l***owest of your results, using the `dh`, `dl`, `kh`, `kl` syntax in your roll.
You can also specify how many to keep.

Examples:
```
Disadvantage / Misfortune by Dropping Highest
[2d20dh]

Advantage / Fortune by Dropping Lowest
[2d20dl]

Advantage / Fortune by Keeping Highest
[2d20kh]

Disadvantage or Misfortune by Keeping Lowest
[2d20kl]

Roll 4 times and Keep the Highest 3
[4d6kh3]
```

## Fixed Results

Sometimes, you already know the result of one or more of the dice you are going to roll.
We call those rolls "fixed".
To tell RPG Sage the value(s) of these "fixed" rolls, you add them at the start of your dice, in parentheses and separate multiple values by commas, ex `(1,2)`.
You still tell it how many and what size to roll.

Examples:
```
Unnatural 20
[(20)1d20]

The first two rolls are 1 and 6, the other 4 are rolled normally
[(1,6)6d6]
```

## No Sort

Normally, die rolls are sorted from lowest to highest when displayed.
If you instead need to see the dice in the order they were rolled, then the `ns` feature is for you!

Example:
```
[8d10ns]
```

<br>

# Dice Tester

If you ever get a bad string of dice results and want to see how RPG Sage's Dice perform across thousands of rolls ... try this!

Valid `die` values: `2`, `3`, `4`, `6`, `8`, `10`, `12`, `20`

Examples:
```
sage! dice test die="6"
sage! dice test die="20"
```

<br>

# Table Roller

RPG Sage can roll on tables in one of two ways:
- Embedded: Your table is embedded in your macro
- External: You provide a url to a TSV formatted table
<br>*(This is most often a Google Sheet using "publish to web" set to TSV.)*

The Table roller expects each possible result to be on its own line, with the following values:
- Die roll or range
- Text of the result

Table Example:
| | |
|---|---|
| 1 | Only on a roll of 1|
|2-3| On a roll of 2 or 3|
|4-5| On a roll of 4 or 5|
| 6 | Only on a roll of 6|

Embedded tables need each item on its own line and uses spaces between the number(s) and the text.

Embedded Table Syntax:
```
[1 Only on a roll of 1
2-3 On a roll of 2 or 3
4-5 On a roll of 4 or 5
6 Only on a roll of 6]
```

<!-- External Table Syntax -->

<br>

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

### Secret Selection
```
[gm#Fighter, Wizard, Rogue]
```
*This treats the roll as a "secret" roll and is handled by the Channel's or Game's settings accordingly.*

> Note: The Multiple, Sorted, Unique, and Secret flags can be mixed and matched in any combination.

<br>

# Simple Math

In addition to rolling dice and selecting things from a list, RPG Sage's dice engine can also do simple math that doesn't involve dice.
This is intended to be a simple, but helpful, addition for folks that want or need to do math in their games.

```
[1+2]
[1+2*3]
[1+2(3-8)]
```

# Complex Math

When doing math / calculations, RPG Sage is capable of the following math functions: `ceil`, `floor`, `hypot`, `max`, `min`, `round`.
Each function can be used by itself, as part of other math (even nested in another function), and also in character stats and dice macros.
> Note: The function names mirror those on the Math library in JavaScript, the coding language that RPG Sage uses. "ceil" is short for "ceiling" and "hypot" is short for "hypotenuse".

### Math.ceil

The `ceil` function will round the given number up.

```
[ceil(3.14)]  --> 4
```

### Math.floor

The `floor` function will round the number down.

```
[floor(3.14)]  --> 3
```

### Math.hypot

The `hypot` function will return the hypotenuse of a right triangle with the given numbers as the known sides.
This simulates finding the direct/diagonal distance between two squares on a grid by using the x (col) and y (row) distances.
It also simulates finding the distance to a flying target by using the distance to the ground under the target and the height of the target.

```
[hypot(15, 20)]  --> 25
```

The `hypot` function can also accept 3 numbers.
This simulates finding the distance to a flying target above a grid by using the x (col) and y (row) and z (height) distances.
> NOTE: This is functionally the same as: `hypot(hypot(x, y), z)`

```
[hypot(15, 20, 25)]  --> 35.35533905932738
```

Because you are likely to get a non-integer, it is recommended you also `round` your `hypot`.

```
[round(hypot(15, 20, 25))]  --> 35
```

### Math.max

The `max` function will return the largest number (maximum value) of the numbers given to it, regardless of the order they are given.

```
[max(2, 3)]          --> 3
[max(5, 9, 2, 0.1)]  --> 9
```

### Math.min

The `min` function will return the smallest number (minimum value) of the numbers given to it, regardless of the order they are given.

```
[min(2, 3)]          --> 2
[min(5, 9, 2, 0.1)]  --> 0.1
```

### Math.round

The `round` function will take the given decimal value and round it off at the nearest integer.
If a second number (integer) is given, then that will be the number of decimal places the first number is rounded to.

```
[round(3.14)]     --> 3
[round(3.14, 1)]  --> 3.1
```
