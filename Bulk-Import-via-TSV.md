[Wiki Home](./Home) | [Feature Guide](./Feature-Guide) | [Quick Start](./Quick-Start) | [E20 Demo](./Demo-E20 "Essence 20 Demo") | [One-Page Wiki](./One-Page-Wiki "All wiki pages in one document")
<br>
Related Topics: [Character Management](./Character-Management), [Character Options](./Character-Options), [Custom Sheet Templates](./Custom-Sheet-Templates.md), [Manual Stats](./Manual-Stats), [Pathbuilder Stats](./Pathbuilder-Stats), [Stats in Dice](./Using-Stats-in-Dice-Rolls.md)

# Bulk Importing Character Stats (tsv)

Do you have a bunch of NPCs or PCs you'd like to set up quickly in sage? Need the monsters to be able to speak too? Well Sage has a bulk import function to help with that!

<br>

## TSV Import

You can create a tsv format table and import that into your sage game to create or update characters:

Examples:
```
sage! npc import tsv="https://docs.google.com/spreadsheets/d/e/2PACX-1vTCgOp_fdkA10iuinkZC1Lf04YwKpXnWgX1Ty7FURklOUsj2-rasvwbGd_cK4oLAQLgm72OEFF2aHDW/pub?gid=878177464&single=true&output=tsv"
```


## Creating a character list

The table must have one heading row and then one or more character rows. It must be in [TSV (Tab separated values)](https://en.wikipedia.org/wiki/Tab-separated_values) format.

The heading row should have the name of each column, which may be chosen from the options listed below, or may be other stats. The `type`, and `name` columns must be present.

Each following row represents a character that will be created or updated when the list is imported. Each row must have a value for the mandatory columns above and may have a value for any other defined column.

TSV Example: https://docs.google.com/spreadsheets/d/1-zW-vbxOqQ7Ldd8gS8WKvUgXKCdpXluAwgmuVxwxKyM/edit?usp=sharing


## Column list

The following are the main columns needed to drive the import. For more detail on each column, see the [Character Options](./Character-Options) and [Channel Options](./Channel-Options) pages.

* `alias` - a short name used for accessing the character without needing to type their entire name.
* `avatar` - the url for the image on the right side of Dialog when using an embeds to display Dialog.
* `charName` -  the name of the parent character of a minion or companion.
* `color` - the color to be used for the sidebar on embeds
* `gameSystem` - the Game System, which determines how RPG Sage handles certain features, such as Dice and Search. Defaults to the `Game`'s system but can be overridden to `none`
* `name` -(required) the display name of the character.
* `token` - the url for the image on the left side of Dialog.
* `type` - (required) Character type: gm, npc, enemy, ally, pc, alt, companion, familiar, hireling, minion
* `user` - for pcs and their companions - assigns the discord id of the player

The other columns are normal stats for the game system, which are handled as normal. e.g. For pf2e if a value for `fort` is defined, then Sage will automatically know what `dc.fort` is. Imported characters that have a `hp.max` value have their `hp` value set to the max.

## Exporting a tsv from Google Sheets

This process will publish a special, read-only version of your character list which you can use to import into Sage.

1.  Navigate to the tab you wish to import (a google sheets document may contain multiple tabs which you might use for different games or scenes)
2.  In the Google Sheets top menu, go to **`File > Share > Publish to web`**.

![image](https://github.com/user-attachments/assets/0e2e48f1-aea8-49b9-b3a3-0c080b05271d)

3.  A new window will pop up. Configure the following settings:
    * In the first dropdown menu under "Link", instead of "Entire Document", select the current tab/sheet.
    * In the second dropdown menu, instead of "Web page", select **`Tab-separated values (.tsv)`**.

![image](https://github.com/user-attachments/assets/2342e894-17c2-4c1b-b2a7-937c10adac34)

4.  Click the green **Publish** button. A confirmation box will ask if you are sure; click **OK**.

![image](https://github.com/user-attachments/assets/6ee5d9be-ef09-4014-8159-2cae48efc971)

5.  Another box will appear with the generated link. Copy this entire URL.

### Troubleshooting

**Changes I make aren't showing up in Sage!**

If you find that edits to the sheet aren't showing up in Sage when you import, the TSV export from Google Sheets may be cached by Sage or Google. To get around this add an arbitrary `&key=value` entry to the end of the URL so it is seen as a new page.
