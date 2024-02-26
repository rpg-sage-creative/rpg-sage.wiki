By default, Sage commands that start with ! or ? require a prefix.
> `sage! help`
<br>`sage! user details`

When the prefix is unset, commands look like:
> `! help`

***

These commands let a Server Owner or "SageAdmin" manage Sage command prefixes.

Get the current Sage Prefix for the server.
> `sage!! prefix get`

Set the Sage Prefix for the server.
> `sage!! prefix set NEW_PREFIX`

Synchronizes the Sage Prefix with the bot's default.
> `sage!! prefix sync`

Unsets the Sage Prefix for the server.
> `sage!! prefix unset`