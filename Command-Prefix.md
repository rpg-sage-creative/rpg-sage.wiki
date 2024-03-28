## What is a Command Prefix?
By default, RPG Sage commands that use `!` or `?` require a prefix.
> `sage! help`
<br>`sage! user details`

When the prefix is unset, commands look like:
> `! help`

<br>

## How to Change the Command Prefix

These commands let a Server Owner or "SageAdmin" manage RPG Sage command prefixes.

***

<br>

```
sage! prefix unset
```

This command makes the `sage` prefix optional for the server. This means you no longer need to add `sage` before a command that use `!` or `?`, as seen above under "What is a Command Prefix?". RPG Sage will still respond to commands with the `sage` prefix even when it isn't required.

***

<br>

```
sage! prefix get
```

This command responds with the current RPG Sage Prefix for the server.
This will tell you if the `sage` prefix is required or if you have made it optional with the `unset` command above.

***

<br>

```
sage! prefix sync
```

This command undoes the `unset` command above, making the `sage` prefix required for the server.

