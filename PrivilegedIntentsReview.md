# Privileged Intents Review

This document is meant to ease future reviews by reminding me where I stored the videos.
It also contains the script I used to created the videos.

## Q & A

### Application Details

What does your application do? Please be as detailed as possible, and feel free to include links to image or video examples.
```
RPG Sage supports immersive TTRPG gaming in Discord. It allows you to roll dice as part of your conversation and receive results almost immediately. You are able to create characters with custom names and avatars and have RPG Sage repost your game play actions and dialog using those names and avatars. Players and Game Masters are able to manage a roster of characters for their games. Game Masters are able to post as NPC characters dynamically, creating names on the fly without need to configure and manage a full roster of characters (which is helpful for throw away NPCs).
```

Do you have a public Privacy Policy telling your users about their data usage?
```Yes```

Where is your Privacy Policy available?
```
RPG Sage's Bio has links to our website, which contains our Privacy Policy and Terms of Service. Both are also listed on our App Discovery page. Our website is also linked to in pinned posts in most of our public channels on our home / support server: https://discord.com/invite/pfAcUMN
```

Please share a link to your Privacy Policy.
```
https://rpgsage.app/privacy.html
```

### Server Members Intent

Why do you need the Guild Members intent?
```
When playing games in Discord, especially RPG games, if can be frustrating to wait on a player that has left the server without letting you know. RPG Sage uses this privileged intent to let you know when a user in your Game is no longer a part of the server, and provides you with a quick mechanism for removing them from your Game.
```

Please provide links to screenshots and/or videos that demonstrate your use case
```
This shows the user "JaiLadnar" as present in the server and a player in the game:
https://code.rpgsage.app/review/discord/JaiLadnarPlayer.png

This shows that a player in the game has left the server (dubbed an orphan) and offers a yes/no prompt to quickly remove them from the game:
https://code.rpgsage.app/review/discord/JaiLadnarOrphaned.png
```

Are you storing any API Data off-platform (outside of Discord)?
```No```

### Presence Intent

Why do you need the Guild Presences intent?
```
When RPG Sage rolls dice for you, the response includes a @Mention of you. When rolling dice in a game, the response includes a @Mention of the Game Master as well as the Player that rolled the dice. When a game is large enough to include multiple Game Masters, RPG Sage will look at online presence to determine which of the Game Masters to @Mention, preferring online Game Masters over offline Game Masters.

We do not have an opt out because our use of Guild Presence only comes into play in a situation where the Game Masters are knowingly sharing a game in which alternate Game Masters are added for the purpose of helping when the primary is offline.
```

Please provide links to screenshots and/or videos that demonstrate your use case
```
These two images show that the dice roll from me (@Randal) also pinged the active Game Master (as seen by the status in the member list).
https://code.rpgsage.app/review/discord/PingOnlineGM_1.png
https://code.rpgsage.app/review/discord/PingOnlineGM_2.png
```

Can users opt-out of having their Presence data tracked?
```No```

Are you storing user activity data off-platform (outside of Discord)?
```No```

### Message Content Intent

Can users opt-out of having their message content data tracked?
```No```

Are you storing message content data off-platform (outside of Discord)?
```No```

Will the message content data be used to train machine learning or AI Models?
*If yes, please explain how in the text box below, including how such models would be used.*
```No```

Why do you need the Message Content intent?
```
RPG Sage is used as a dialog reposter. This means that you can post character dialog directly in chat and RPG Sage will read it, parse it for details about how to display your dialog (such as within an embed, what image to post alongside the dialog). RPG Sage is also a dice bot. This means that you can include specially formatted dice syntax in your messages (both in character and out of character) and RPG Sage will generate the results randomly and format these results for you. RPG Sage is also highly configurable/customizable, including many different game system rules for dice and character stats, and almost every admin command you can use is accessible directly in message chat, ex: `sage! pc create name="Wizard" token="URL_HERE"`
```

Please provide links to screenshots and/or videos that demonstrate your use case
```
Our Feature Guide has a nice sampling of images that show how we read your message and respond with dialog or dice results: https://rpgsage.app/features.html

Our Quick Start Guide, while lacking in images, does a pretty good job of showing what to type and telling you what to expect: https://github.com/rpg-sage-creative/rpg-sage/wiki/Quick-Start

Additionally, this video shows live examples of RPG Sage reading my dialog input and reposting with the character's name as well as reading my dice inputs and posting the results for me: https://code.rpgsage.app/review/discord/MessageContents.mov
```


## MessageContents.mov - Script

Ensure Sage is in the channel (threads/forum posts):
```
<@644942473315090434> join this channel
```

Set channel to PF2E Misc:
```
sage!channel update type=misc game=pf2e
```

GM + NPC Dialog example:
```
gm::You have arrived in town and see a couple chatting by a tree.
gm::(Man By Tree)::**"... and so that's why I told him ..."**
gm::(Woman By Tree)::**"Who are they?"** the woman interrupts, pointing at you.
gm::Please roll your social interaction skill check (Diplomacy, Intimidation).
```

Dice example:
```
[1d20 + 5 Diplomacy]
[1d20 + 2 Intimidation]
[1d20 + 1 Pure Charisma]
```