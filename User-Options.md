These options are used during [User Management](./User-Management).

>  *Note: multiple options can be set at the same time*

<br>

### `dialogPostType=""`
***

This determines how RPG Sage's dialog posts are handled.

Valid `dialogPostType` values:
- `EMBED` uses an embed that includes the character's avatar on the right. *(default)*
- `POST` uses a simple message post some screen readers cannot read Discord embeds.
- `UNSET` uses the dialogPostType method inherited from either the User, Game, or Server.

Examples:
```
sage! user update dialogPostType="post"
sage! user update dialogPostType="unset"
```

> NOTE: The `embed` option uses Discord embeds to show your content, but RPG Sage has no way of knowing if you have embeds turned on or off! If you plan on using embeds, you will need to ensure they are turned on in your Discord settings. As of this edit, they are in Settings > Chat > Embeds and Link Previews.

<br>

### `dmOnDelete=""`
***

This tells RPG Sage if it should DM you the details about messages you delete using RPG Sage commands.

Valid `dmOnDelete` values:
- `true`
- `false`
- `yes`
- `no`

<br>

Examples:
```
sage! user update dmOnDelete="yes"
sage! user update dmOnDelete="false"
```

### `dmOnEdit=""`
***

This tells RPG Sage if it should DM you the details about messages you edit using RPG Sage commands.

Valid `dmOnEdit` values:
- `true`
- `false`
- `yes`
- `no`

Examples:
```
sage! user update dmOnEdit="true"
sage! user update dmOnEdit="no"
```

<br>

### `sagePostType=""`
***

This determines how RPG Sage's command posts are handled.

Valid `sagePostType` values:
- `EMBED` uses an embed. *(default)*
- `POST` uses a simple message post (some screen readers cannot read Discord embeds).
- `UNSET` uses the sagePostType method inherited from either the Game, or Server.

Examples:
```
sage! user update sagePostType="post"
sage! user update sagePostType="unset"
```

> NOTE: The `embed` option uses Discord embeds to show your content, but RPG Sage has no way of knowing if you have embeds turned on or off! If you plan on using embeds, you will need to ensure they are turned on in your Discord settings. As of this edit, they are in Settings > Chat > Embeds and Link Previews.

<br>

### `orgPlayId=""`
***

This stores your Paizo Organized Play Id.

Example:
```
sage! user update orgPlayId="123456"
```

> Note: This is currently a convenience, but also will be linked to characters that you give a PFS char number to in the future to help GMs with reporting.