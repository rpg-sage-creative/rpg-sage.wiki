### Channel Commands

These commands let a Server Owner or "SageAdmin" manage channels.
These commands also let a "GameAdmin" or GameMaster manage game channels.

Add a channel to a Game
```
sage! channel add #ChannelReference optionKey="optionValue"
```

View Channel details for the current channel
```
sage! channel details
```

Remove a channel from a Game
```
sage! channel remove #ChannelReference
```

Modify Channel options for the current channel
```
sage! channel set optionKey="optionValue"
```

<br>

***

### Channel Options
*(multiple options can be set at the same time)*

`crit="timestwo|rolltwice|addmax|unset"`
<br>This sets how Critical Hit damage is calculated *(DnD5e and PF2e only)*
- `TIMESTWO` rolls the dice and multiplies the results x2. *(default)*
- `ROLLTWICE` rolls the damage twice and adds the results together.
- `ADDMAX` rolls the dice once and then adds max damage to the result. *(RPG Sage House Rule)*
- `UNSET` uses the crit method inherited from either the Game or the Server.

`dialogtype="embed|post|unset"`
<br>This determines how Sage's dialog posts are handled.
- `EMBED` uses an embed that includes the character's avatar on the right. *(default)*
- `POST` uses a simple message post some screen readers cannot read Discord embeds.
- `UNSET` uses the dialogtype method inherited from either the User, Game, or Server.

`diceoutput="xxs|xs|s|m|l|xl|xxl|rollem|unset"`
<br>This determines how compact or expanded the dice results are displayed.
- `M` *(default)*
- `ROLLEM` uses the diceoutput method that most closely emulates what Rollem uses.
- `UNSET` uses the diceoutput method inherited from either the Game or the Server.

`dicepost="post|embed|unset"`
<br>This determines how Sage posts dice results.
- `POST` will output dice results in a simple post.
- `EMBED` will output dice results in an embed in a post. *(default)*
- `UNSET` uses the dicepost method inherited from either the Game or the Server.

`dicesecret="dm|gm|hide|ignore|unset"`
<br>This determines how Sage reacts to dice with the word "secret" in them.
- `DM` tells Sage to find the first available GM and send the dice results to them as a DM.
- `GM` tells Sage to find a GM channel and send the dice results there. If no GM channel exists, this is treated as DM.
- `HIDE` tells Sage to hide/redact the results using spoiler tags.
- `IGNORE` simply ignores them. *(default)*
- `UNSET` uses the dicesecret method inherited from either the Game or Server.

`gametype="dnd5e|e20|pf1e|pf2e|quest|sf|none"`
<br>This determines how Sage handles certain features, such as Dice and Search.
- `CNC` Coyote & Crow
- `DND5E` Dungeons & Dragons 5e
- `E20` Essence 20 system (G.I. Joe, Power Rangers, Transformers, etc.)
- `PF1E` Pathfinder RPG
- `PF2E` Pathfinder 2e
- `QUEST` Quest RPG
- `SF1E` Starfinder
- `VTM5E` Vampire: The Masquerade (5e)
- `NONE` *(default)*

`type="ic|ooc|misc|gm|unset"`
<br>This determines how Sage handles certain features, such as Dialog and Dice.
- `IC` denotes an In Character channel, thus only Dialog and Dice are allowed for GMs and Players. 
- `OOC` denotes an Out of Character channel, thus all Sage commands are allowed for GMs and Players. 
- `MISC` denotes an Miscellaneous channel, thus all Sage commands are allowed for GMs and Players. 
- `GM` denotes an Game Master channel, thus all Sage commands are allowed for only GMs. 
- `UNSET` tells Sage that this isn't a specific channel type, allowing you to customize the options. 

*Note: A GM only channel is where secret dice rolls are sent!*