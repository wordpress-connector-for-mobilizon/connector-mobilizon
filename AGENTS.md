# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm install
composer install

# Build (@wordpress/scripts)
npm run build       # production build into build/
npm start           # development build with watch mode
npm run plugin-zip  # package the plugin as a zip

# Test
composer test       # PHP tests (PHPUnit)
npm run test:unit   # JavaScript unit tests (wp-scripts, Jest)
npm run test:e2e    # end-to-end tests (wp-scripts)

# Lint & format
npm run lint:js     # lint JavaScript
npm run lint:css    # lint styles
npm run lint:md:docs
npm run lint:pkg-json
npm run format      # format with wp-scripts (Prettier)

# Release
node scripts/bump-version.js patch|minor|major|x.y.z [--dry-run]
```

To run a single PHPUnit test:

```bash
./vendor/bin/phpunit --filter TestMethodName tests/SomeTest.php
```

A husky pre-commit hook runs `composer test` and `lint-staged` (Prettier on all files).

## Architecture

This is a WordPress plugin that fetches upcoming events from a [Mobilizon](https://mobilizon.org) instance (a federated event platform) and displays them on a WordPress site.

### Three display methods, one data pipeline

Events can be displayed via a **Gutenberg block**, a **shortcode** (`[connector-mobilizon-events-list]`), or a **sidebar widget**. All three share the same PHP data pipeline:

```
WordPress admin settings (Mobilizon URL)
    → GraphQlClient.php  (queries Mobilizon GraphQL API)
    → EventsCache.php    (WordPress transients, 120s TTL, key = MD5 of params)
    → formatter classes  (timezone-aware date/location formatting)
    → PHP templates (includes/view/)
```

### Rendering

All three display methods render **server-side** in PHP via `includes/view/events-list.php`:

- `EventsListBlock.php` — block `render_callback`, registered from `build/blocks/events-list/block.json`
- `EventsListShortcode.php` — shortcode
- `EventsListWidget.php` — widget (form in `includes/view/events-list-widget/form.php`)

In the block editor, `src/blocks/events-list/edit.js` shows the inspector controls (events count, group username(s)) and previews the block with `ServerSideRender`, which calls the same PHP `render` method. There is no custom REST endpoint.

### Build pipeline

`@wordpress/scripts` (`wp-scripts build`) builds from `src/`. The entry point is discovered from `src/blocks/events-list/block.json` (`editorScript: file:./index.js`) and output goes to `build/`. Plugin PHP files live in the repository root and `includes/` and are not copied to `build/`; only the block's `block.json` and bundled JS are.

### Versioning

The version appears in `package.json`, `connector-mobilizon.php`, `includes/Constants.php` and `readme.txt`. Never edit it by hand; use `scripts/bump-version.js` at release time.

### PHP namespace

All PHP classes live under `MobilizonConnector\` (PSR-4 autoloaded from `includes/`, see `composer.json`).

### Tests

- **PHP**: PHPUnit 9 — test files are `tests/*Test.php`, covering `GroupNameHelper`, `LineFormatter`, and `LocalDateTime`. Bootstrap is `tests/autoload.php`.
- CI (`.github/workflows/test.yml`) builds and runs `composer test` on Node 22 and PHP 8.3–8.6.

### Key files

| File                         | Role                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| `connector-mobilizon.php`    | Plugin entry point; singleton init, hook registration                 |
| `includes/GraphQlClient.php` | Queries Mobilizon GraphQL, base64-encodes pictures                    |
| `includes/EventsCache.php`   | Transient-based caching layer                                         |
| `includes/Settings.php`      | Admin settings page (Mobilizon URL)                                   |
| `includes/SiteSettings.php`  | Reads WordPress date/time/timezone settings                           |
| `includes/Constants.php`     | Plugin constants (e.g. `PLUGIN_VERSION`)                              |
| `src/blocks/events-list/`    | Block definition (`block.json`) and editor UI (`edit.js`, `index.js`) |
| `scripts/bump-version.js`    | Updates the version in all files                                      |
