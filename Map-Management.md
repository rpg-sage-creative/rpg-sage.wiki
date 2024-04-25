
# Importing a Map

RPG Sage has the ability to render maps and allow GMs and Players to move tokens on that map.
The images must be publicly available on the internet via url (http/https).
You can build a map at https://rpgsage.io/maps/ and export the file needed to import your map.
By posting that file as an attachment, RPG Sage will attempt to import and render your map.

# Selecting Tokens

By clicking on the button that looks like a person, you can cycle through your tokens to select the one you want to move.
While Game Masters can select any token, Players can only select those assigned to them (generally their PC and companions).

# Moving Tokens

## Moving Tokens by Click

Once you have your token selected, you can click on one of the direction arrows to move your token one square in that direction.

## Moving Tokens by Posting Compass Directions

This command allows you to move your token more than one square at a time. The compass directions are read from brackets, in order, separated by spaces. Before moving your token, you will get a confirmation prompt that lists movement by using arrows to point in the directions you indicated.

Valid Compass Direction Values:
- `NW`, `N`, `NE`, `W`, `E`, `SW`, `S`, `SE`

Arrow Character Equivalents:
- ↖, ⬆, ↗, ⬅, ➡, ↙, ⬇, ↘

Movement Examples:
```
sage! map move [S S S SE]
sage! map move [N NE E NE E]
```

# Other Map Features

## Auras

Tokens can have auras attached to them. Only one aura per token can be selected at a time.
You toggle your active token by clicking the yellow circle button.

## Deleting Images/Tokens

Game Masters can delete an image or token by selecting it and then clicking the red ❌ button.

## Terrain

Game Masters can move terrain layer images in much the same way you move tokens.
They must first select the active terrain image/tile by clicking on the mountain button until they select the tile they want to move/delete.

### Z-Index

Game Masters can move the z-index (the order images/tokens render from top to bottom) with the up/down arrows on the right.
