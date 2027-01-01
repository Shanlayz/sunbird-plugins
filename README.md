# Sunbird plugin catalog

Add this community repository once to install plugins and get updates through Sunbird.

1. Open **Settings → Sunbird → Plugin Catalog → Add Repository**.
2. Enter `Shanlayz/sunbird-plugins` and confirm.
3. Find the plugin under this repository, review its permissions and choose **Install**.

If your build asks for an HTTPS index, use:

```text
https://github.com/Shanlayz/sunbird-plugins/releases/latest/download/external.json
```

**Moving from + URL or + File?** Adding the repository alone does not change an installed plugin's source. Record your settings, remove the standalone copy and install the same plugin from this catalog once. For Member Count, choose either the bundled version or Stacked.

**Member Count (Stacked) Install button won't click?** Sunbird's catalog also lists an official `member-count` card, and both cards' buttons get the same internal button ID (`sunbird-cat-member-count`), which breaks click handling. Type **`Stacked`** in the Plugin Catalog search box so only the Stacked card remains (redraw tabs if the button stays gray), then click **Install**. Or install directly with **Plugins → Install from URL** (`LinkPlus` toolbar icon) using:

```text
https://raw.githubusercontent.com/Shanlayz/sunbird/member-count-stacked-v1.3.0/plugins/member-count/dist/member-count.wasm
```

## Plugins

| Plugin | Target |
| --- | --- |
| [Show Hidden Channels](https://github.com/Shanlayz/show-hidden-channels-sunbird) · preview | Windows x64 |
| [MonoFit](https://github.com/Shanlayz/monofit-sunbird) | Windows x64 |
| [VC Narrator](https://github.com/Shanlayz/vc-narrator-sunbird) · native speech helper | Windows x64 |
| [No Member Accessories Lite](https://github.com/Shanlayz/no-member-accessories-sunbird) · Sunbird 0.9.0 or later | Windows x64 |
| [Member Count (Stacked)](https://github.com/Shanlayz/sunbird/tree/feature/member-count-stacked/plugins/member-count) | Desktop |

## Updates

Use **Check for Updates** in Sunbird or enable **Auto-update Sunbird on launch**. New permissions may need approval. Keep the repository added to receive updates.

GitHub Actions checks the five projects every six hours. It selects versioned stable releases, allowing previews for Show Hidden Channels, and verifies each tagged file against the GitHub release asset's SHA-256. A failed check leaves the previous catalog in place. The [latest release](https://github.com/Shanlayz/sunbird-plugins/releases/latest) contains the live `external.json`.

To validate locally, run `node build.mjs` with Node.js 20+, curl and an authenticated GitHub CLI.
