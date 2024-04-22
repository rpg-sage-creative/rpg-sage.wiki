# Manual Stats in Dice Rolls

When playing your character, you can save pretty much any information you want as a "stat" by using the `sage! pc stats name="" key="value"` command. This allows you to access these values in your dice rolls (and most importantly, macros).

## Simple Dice Example: Initiative

```
sage! pc stats name="Bob the Fighter" init="+1"
```

You can now roll init with:
```
[1d20 + {pc::init}]
```

... which becomes ...
```
[1d20 + 1]
```

<br>

## Simple Macro Example: Intiative

You can now build an init macro with:
```
sage! macro set name="init" dice="[1d20 + {pc::init} init]"
```
You can now roll init with:
```
[init]
```
... which becomes ...
```
[1d20 + {pc::init}]
```
... which becomes ...
```
[1d20 + 1]
```

### Note: Fun With Macros

> By default, *your* Macros are global to *you*, meaning *you* can access them on any server using RPG Sage. By creating the above `init` macro that specifically targets `pc`, you have made a single macro that you can use to roll initiative for every single one of your characters on every single server you play on ... assuming you set their `init` value using `sage! pc stats ...`

<br>

## Manual Stats vs Pathbuilder Stats

What happens if you link a Pathbuilder character and have or want manual stats? What happens if you set a manual stat with the same name as a Pathbuilder stat? ... They play nice together! *(generally)*

When accessing a stat from your character, RPG Sage first checks your manual stats for the "key" you are using. If it doesn't find it, then it will check to see if you have a linked Pathbuilder character. If so, it will try to get the value from there. If nothing is found, then the whole entry `{pc::key}` will wind up in your dice roll to show you that it wasn't found.

<br>

## Nested Stats

Yup, you read that right.

We will expand on this topic later, but for now, know that you can do things like:
```
sage! pc stats name="Rogue" dex="+4" level="3" prof.simple="+2" mod.dagger="{Rogue::dex}+{Rogue::level}+{Rogue::prof.simple}"
```
... and roll ...
```
[1d20 + {Rogue::mod.dagger} dagger atk]
```
... to get ...
```
[1d20 + 9 dagger atk]
```
