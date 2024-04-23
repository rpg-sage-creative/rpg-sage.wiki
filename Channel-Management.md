# Channel Management

These commands let a Server Owner or "SageAdmin" manage channels.
These commands also let a "GameAdmin" or GameMaster manage game channels.

## View Channel Details

This command displays information about the the current Channel.
It lists things like the Channel type, the Game it is a part of, dice settings, search settings, and more.

Example:
```
sage! channel details
```

## Update a Channel

This command allows you to change a Channel's settings.
You only need to include the settings you want to change.
You are also able to `unset` a setting to return it to the default.
Channel Options are detailed [here](./Channel-Options).

Examples:
```
sage! channel update type="ooc"
sage! channel update diceoutput="xxl" dicesecret="unset"
```