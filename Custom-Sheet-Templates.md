[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Character Management](./Character-Management), [Character Options](./Character-Options), [Custom Sheet Templates](./Custom-Sheet-Templates.md), [Manual Stats](./Manual-Stats), [Pathbuilder Stats](./Pathbuilder-Stats), [Stats in Dice](./Using-Stats-in-Dice-Rolls.md)

# Custom Sheet Templates

You can customize certain aspects of your character's output using templates.
A template is a value that lets you setup what you want to say and put in where you want values from your character to be.
A simple template that shows your character's name and hit points and max hit points could be: `{name} ({hp}/{hp.max} HP)`.

The value in braces `{name}` is the key (or name) of the stat/value of your character, usually one you set using the update command but it can also be an imported stat you can access in dice/macros (see Manual Stats, Pathbuilder Stats, and Stats in Dice for more).

Boring Example:
> Bob the Wizard
> - "Hey, healer, can you heal me?"
> Healie the Cleric
> - "Um, how hurt are you?"

Templated Example (using sample template above):
> Bob the Wizard (1/25 HP)
> - "Hey, healer, can you heal me?"
> Healie the Cleric (20/20 HP)
> - Dang, dude, how'd you get so beat up!?

## Display Name Template

By adding a display name template, you can alter the way your character's name is displayed every time you post dialog or display your character's details. See silly example above.

Setting Display Name Template:
```
sage! pc update displayName.template="{name} ({hp}/{hp.max} HP)"
```

> **NOTE:** If you do not include `{name}` in the template then the character's name will *NOT* be displayed.

## Dialog Footer Template

You can set a template that will be added to the bottom of every dialog you post.
```
sage! pc update dialogFooter.template="{hp}/{hp.max} Hit Points; {heroPoints}/3 Hero Points"
```

Related to this, are the `sheet.url` and `sheet.link` values, below.

### `sheet.url`

The `sheet.url` value on your character represents a url to where somebody can see your character sheet.
If you have an imported Pathbuilder or PDF character sheet, you can set `sheet.url` to `on` and it will use the connected imported sheet's message url.
Otherwise, you can set `sheet.url` to any url you want.
When you "get" the stat `sheet.url` you will get the url (if valid) surrounded by `<>` characters to avoid discord trying to preview the link.
This can be used in your dialog footer template.

### `sheet.link`

The `sheet.link` value on your character is a shortcut for formatting your `sheet.url` value as a masked link with the pencil ascii character.
This is intended to let you have a minimally intrustive link to your character's sheet at the footer of your dialog posts.
This value only exists if you have a valid `sheet.url` as the following: `[✎]({sheetUrl})`

> Some notes about dialog footer templates and sheet url and sheet link.
> - If your character has a dialog footer template, it will be added to the bottom of every dialog post.
> - If you have a valid `sheet.link` and the `sheet.url` is *NOT* in your dialog footer template, `sheet.link` will be added to the end of your dialog footer template.
> - If you do *NOT* have a dialog footer template but you have a valid `sheet.link`, it will be added to the end of every dialog post.

## Custom Sheet Template

Normally, when you view your character details, the stats are listed in alphabetical order.
If you have the character's `gameSystem` set to a d20 based game (ex: D20, 5e, PF, SF) some stats, such as the basic 6 stats (Str, Dex, etc) are instead listed horizontally as a group (instead of alphabetically in the list). These are the basic "simple sheets" that are built into RPG Sage. *They will get expanded upon as time permits.*

> Since we haven't had time to fully flesh out these "simple sheet" templates for all the games (that we support or that you play) we have now given you the power to build your own custom sheets.

You can create multiple templates that can be nested in the custom sheet template.
Templates are listed at the bottom of all stats.
This was done to make it a little easier to organize your custom sheets.

Example Custom Sheet Template:
```
sage! pc update stats.template="S {str} / D {dex} / Co {con} / I {int} / W {wis} / Ch {cha}"
sage! pc update hp.template="{hp}/{hp.max} HP" ac.template="{ac} AC ({ogac} Off-guard)"
sage! pc update customSheet.template="{stats.template}
{ac.template} {hp.template}"
```

> Some notes about custom sheet templates
> - If you have a gameSystem set to one with a simple sheet, the simple sheet will always display first (as `Stats {gameSystem}`)
> - Custom sheet stats are displayed under `Custom Stats` (unless you change it with `customSheet.template.title`)
> - All other stats are listed under `Other Stats` when there is a simple sheet or a custom sheet or simply `Stats` when neither are present.
> - All templates (and their titles) are listed last under `Templates`

To change "Custom Stats":
```
sage! pc update customSheet.template.title="Character Stats"
```