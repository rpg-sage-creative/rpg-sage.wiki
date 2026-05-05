[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Character Management](./Character-Management), [Character Options](./Character-Options), [Custom Sheet Templates](./Custom-Sheet-Templates.md), [Manual Stats](./Manual-Stats), [Pathbuilder Stats](./Pathbuilder-Stats), [Stats in Dice](./Using-Stats-in-Dice-Rolls.md)

# Manual Stats

When managing your Character, you can save pretty much any information you want as a "stat" by using the `pc update` command.
These stats are visible when you view your character details.
They are also accessible in your dice rolls (and most importantly, macros).

## Basic Example

Stats are set using the format `key="value"`.
- `key` can only have letters, numbers, and periods
- `value` can be anything, as long as it is quoted

*Mobile devices often use curly quotes and it can be easy to get mismatched quote characters.*

Common Examples:
```
sage! pc update name="Bardok" level="2"
sage! pc update name="Bardok" hp="10" hp.max="20"
sage! pc update name="Bardok" mod.dex="+3" dexterity="16"
sage! pc update name="Bardok" prof.Stealth="+2" proficiency.Stealth="Trained"
```

Removing / Unsetting a Stat is done by setting the stat to an empty value.
Unset Example:
```
sage! pc update name="Bardok" level=""
sage! pc update name="Bardok" proficiency.Stealth=""
```

<br>

## Simple Dice Example: Initiative

```
sage! pc update name="Bob the Fighter" init="+1"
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

> By default, *your* Macros are global to *you*, meaning *you* can access them on any server using RPG Sage. By creating the above `init` macro that specifically targets `pc`, you have made a single macro that you can use to roll initiative for every single one of your characters on every single server you play on ... assuming you set their `init` value using `sage! pc update ...`

<br>

## Manual Stats vs Pathbuilder Stats

What happens if you link a Pathbuilder character and have or want manual stats? What happens if you set a manual stat with the same name as a Pathbuilder stat? ... They play nice together! *(generally)*

When accessing a stat from your character, RPG Sage first checks your manual stats for the "key" you are using. If it doesn't find it, then it will check to see if you have a linked Pathbuilder character. If so, it will try to get the value from there. If nothing is found, then the whole entry `{pc::key}` will wind up in your dice roll to show you that it wasn't found.

You can read more about Pathbuilder Stats [here](./Pathbuilder-Stats).

<br>

## Nested Stats

Yup, you read that right.

We will expand on this topic later, but for now, know that you can do things like:
```
sage! pc update name="Rogue" dex="+4" level="3" prof.simple="+2" mod.dagger="{Rogue::dex}+{Rogue::level}+{Rogue::prof.simple}"
```
... and roll ...
```
[1d20 + {Rogue::mod.dagger} dagger atk]
```
... to get ...
```
[1d20 + 9 dagger atk]
```

<br>

## Hidden Stats

When setting your character's stats, you may want to keep values hidden. For instance, the AC of an NPC. Well, surprise! RPG Sage will allow you to add spoilers to stats!

> Note: This feature was intended for AC values of DnD / Pathfinder and their clones. It should work for any dice test, but it might get weird if you spoiler other stats.

Example:
```
sage! npc update name="Gobbo" ac="||15||"
```

Usage:
```
[1d20 + 5 ac {Gobbo::ac}]
```

When displaying the Dice results, the success/failure should be displayed as normal. Instead of showing the AC, however, the results will include `??` where the AC should otherwise be.

<br>

## Game System Stats

If your character is for DnD5e, Pathfinder, or Starfinder, RPG Sage has some convenient stats display tweaks for you. By setting your `gameSystem`, you can tell RPG Sage how to treat and display basic abilities, saving throws, hit points, and more!

For instance:
```
sage!pc create name="Willy the Wizard" gameSystem="pf2e" str="+0" dex="+0" con="+0" int="+4" wis="+2" cha="+2" hp="5" hp.max="12" ac="13"
```
Instead of listing all those stats out one at a time, RPG Sage will display them in a format you are familiar with:
> Willy the Wizard<br>
>
> PF2e Stats<br>
> Str +0, Dex +0, Con +0, Int +4, Wis +2, Cha +2<bR>
> HP 5/12<br>
> AC 13

## Derived Stats

There are some stats that alter the value of another stat to make your life a little easier.

`half.dn.XZY`
<br/>
This gets the value for `XYZ`, divides it by two, then rounds *down*.

`half.up.XZY`
<br/>
This gets the value for `XYZ`, divides it by two, then rounds *up*.

`mod.ABILITY`
<br>
This is a convenience for characters using the 6 ability stats common to d20 games: Strength, Dexterity, Constitution, Intelligence, Wisdom, Charisma. The logic assumes that the stat is stored as the full value (generally between 3 adn 18). The `mod.ABILITY` stat will look up the ability's value and get the modifier, using the standard formula: `floor(({abilityValue}-10)/2)`. A shorter way of accessing this ability modifier is to use the 3-letter abbreviation, thus `str` is the same as `mod.strength`.

## Currency

If you are storing your character's currency in stats that match the commonly used denominations, then you can get a summary of all their currency usign the two stats below. You can set your currency values using the incrementer update options of `=`, `+=`, `-=`, `++`, and `--`, for example:
```
sage! pc update gp+=2 sp+=34 cp=123
```

`currency.raw`
<br>
This represents that current values of their currency as they are stored, and they should be listed in in order from biggest to smallest denomiations.

`currency`
<br>
For readability, this represents a "simplified" value of your currency by rolling values up to the highest denomination. Example: Instead of listing your currency as 1 gp, 23 sp, 456 cp (as `currency.raw` might) `currency` would list that same total value as `7 gp 8 sp 6 cp`

> NOTE: This feature is currently only functional for games with currency that matches Dungeons & Dragons (cp, sp, ep, gp, pp), Pathfinder (cp, sp, gp, pp), and Starfinder (credits, upb).

*This feature will be expanded over time.*