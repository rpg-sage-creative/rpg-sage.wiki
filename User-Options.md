These options are used during [User Management](./User-Management).

>  *Note: multiple options can be set at the same time*

<br>

### `dialogType=""`
***

This determines how RPG Sage's dialog posts are handled.

Valid `dialogType` values:
- `EMBED` uses an embed that includes the character's avatar on the right. *(default)*
- `POST` uses a simple message post some screen readers cannot read Discord embeds.
- `UNSET` uses the dialogtype method inherited from either the User, Game, or Server.

Examples:
```
sage! user update dialogtype="post"
sage! user update dialogtype="unset"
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
