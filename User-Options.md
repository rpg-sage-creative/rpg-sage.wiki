These options are used during [User Management](./User-Management).

>  *Note: multiple options can be set at the same time*

<br>

### `dialogDiceBehavior=""`
***

This determines if RPG Sage treats `[]` as regular dice and `[[]]` as inline dice (default behavior), or the reverse.

Valid `dialogDiceBehavior` values:
- `DEFAULT` normal behavior is that `[]` send separate results and `[[]]` provide results in the dialog *default*
- `INLINE` inline behavior is that `[[]]` send separate results and `[]` provide results in the dialog

Examples:
```
sage! user update dialogDiceBehavior="inline"
sage! user update dialogDiceBehavior="default"
```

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
- `TRUE` or `YES`
- `FALSE` or `NO` *default*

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
- `TRUE` or `YES` *default*
- `FALSE` or `NO`

Examples:
```
sage! user update dmOnEdit="true"
sage! user update dmOnEdit="no"
```

<br>

### `moveDirectionOutputType=""`
***

This determines how RPG Sage's displays movement directions when it parses your input in dialog / maps.
If you move a map token using `[n n n ne e e]` or include it in a dialog post, RPG Sage converts it to arrows to make it more readable.
This setting determines how those arrows are displayed to you.

Valid `moveDirectionOutputType` values:
- `COMPACT` counts the same direction to reduce arrows, as: 3️⃣⬆️ ↗️ 2️⃣➡️ *(default)*
- `VERBOSE` displays each direction as an arrow, using no numbers, as ⬆️ ⬆️ ⬆️ ↗️ ➡️ ➡️

Examples:
```
sage! user update moveDirectionOutputType="verbose"
sage! user update moveDirectionOutputType="compact"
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