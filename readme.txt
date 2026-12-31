# Connector for Mobilizon
Contributors: dwaxweiler
Donate link: https://paypal.me/dwaxweiler
Tags: mobilizon, events
Stable tag: 2.6.2-next
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 8.0
License: Apache-2.0

Display Mobilizon events in WordPress.

## Description

Connector for Mobilizon allows you to display the upcoming events of [Mobilizon](https://joinmobilizon.org/), which is a federated event listing platform, on your WordPress website.

Features
- Display events as Gutenberg block, as widget and as shortcode
- Display events' picture, if available, title with link, date, and location, if available
- Cache requests' responses for 2 minutes in the database
- Configure number of events to show per block, per widget and per shortcode
- Optionally filter events by one or more public groups per block, per widget and per shortcode
- Set the URL of the Mobilizon instance in the settings

This plugin requests the events via Mobilizon's GraphQL API and respects the events' start and end time display options.

The block, shortcode and widget display event times in the WordPress site's time zone. To change it, go to **Settings → General → Timezone**. Choose a city such as Europe/Berlin to account for daylight saving time. For example, an event starting at 10:00 UTC appears at 11:00 in Berlin in January and at 12:00 in July.

The source code is available on [Github](https://github.com/dwaxweiler/connector-mobilizon).

## Installation

Install this plugin on the "Add Plugin" page in the administrator backend of your WordPress website by searching for it by its name or by uploading its archive by clicking on "Upload Plugin".
In both cases, you then need to click the corresponding "Install now" button.

After the installation, you can adapt the URL of the Mobilizon instance whose events you want to list on the plugin's settings' page.

### Custom styling
You can change the appearance of this plugin completely by adding your own CSS code.

The BEM naming convention is used, which results in the following class names:
- `connector-mobilizon_events-list` is used at the root container element.
- `connector-mobilizon_events-list--error` is added to the root container element if an error message is displayed instead of events.
- The child elements have class names with a name appended. For example, `connector-mobilizon_events-list__picture` is used for the picture element.

Use the developer tools of your browser to check all the names.

### Shortcode usage

Shortcode format with limiting the number of events to show to 3 for example: `[connector-mobilizon-events-list events-count=3]`

Optionally, you can only show the events of one or more groups by indicatings their usernames: `[connector-mobilizon-events-list events-count=3 group-name="mygroup"]`
Multiple group usernames have to be separated by comma: `[connector-mobilizon-events-list events-count=3 group-name="mygroup1,mygroup2,mygroup3"]`
You have to use their username, e.g. `@nosliensvivants`, and append the name of their instance if they use a different one, e.g. `@yaam_berlin@mobilize.berlin`.

## Screenshots
1. List of 3 events
2. List of 4 events of one group
3. Gutenberg block in editor
4. Widget creation
5. Shortcode creation
6. General settings

## Changelog

### [2.6.2]
#### Fixed
- Fix minimum PHP version not being read

### [2.6.1]
#### Removed
- Remove unused dependency esm
#### Fixed
- Set minimum PHP version to version 8.0 to reflect usage
- Fix caching of events filtered by groups by removing the timestamp from the key
#### Security
- Escape URLs with `esc_url()` instead of `esc_attr()`
- Improve security and privacy when opening external links from editor
- Validate queries to external URLs to avoid Server Side Request Forgery (SSRF) attacks
- Prevent downloading images exhausting resources by specifying a size limit of 10 MB
- Harden direct file access check of `uninstall.php`

### [2.6.0]
#### Changed
- Confirm compatibility with WordPress 7.2
- Upgrade dependencies
- Respect WordPress HTTP settings by switching to `wp_remote_post()` for GraphQL requests
- Reduce number of calls to load URL from settings
#### Removed
- Remove HTML escaping from exception constructors
#### Fixed
- Fix group username filter on widgets
- Fix showing group not found error message in editor
#### Security
- Harden direct file access check

### [2.5.0]
#### Added
- Respect Mobilizon's start and end time display options
#### Changed
- Confirm compatibility with WordPress 7.1
- Make the events list block compatible with Block API version 3 for iframe editor compatibility, requiring WordPress 6.3 as new minimum
#### Fixed
- Use correct WordPress terminology shortcode
#### Security
- Upgrade dependencies
- Prevent XSS injections in block editor via malicious event titles

### [2.4.0]
#### Changed
- Display group name instead of username on show more button
- Update dependencies
#### Fixed
- Clarify that group usernames are used in group filter

### [2.3.0]
#### Changed
- Confirm compatibility with WordPress 7.0
- Update dependencies

### [2.2.0]
#### Added
- Add wrappers and class names following the BEM naming convention for easier CSS formatting
#### Changed
- Update dependencies
- Switch from `date()` to `gmdate()` and to non-obsolete ATOM date format
#### Security
- Exit also object-oriented files when called directly

### [2.1.0]
#### Added
- Allow to filter by multiple group names
#### Changed
- Confirm compatibility with WordPress 6.9
- Update dependencies
#### Removed
- Revert escaping strings in blocks as React takes care of it
#### Security
- Add missing output escapes detected by Plugin Check

### [2.0.0]
#### Added
- Display "Show more events" button below the events list
- Document basic installation
- Add settings link to action links of plugin on plugins page
- Add donation link to meta row of plugin on plugins page
#### Changed
- Use `wp_remote_get()` instead of cURL functions for downloading the images
- Use date and time formats from general site settings
- Update dependencies
#### Removed
- Removed option "Display named offset"
#### Fixed
- Show group not found error message in block
#### Security
- Escape translated strings to prevent HTML injections

### [1.4.0]
#### Changed
- Update dependencies
- Confirm compatibility with WordPress 6.8

### [1.3.0]
#### Added
- Comment for translators what placeholder will contain
#### Changed
- Confirm compatibility with WordPress 6.7
- Load block script only in footer to reduce waiting time
- Update dependencies
#### Fixed
- Mark event-related data as non-translatable within plugin
- Add version number to script registration to break browser caching
- Handle location being null

### [1.2.0]
#### Added
- Display event picture if available
#### Changed
- Update dependencies

### [1.1.0]
#### Added
- Add some spacing between event items
#### Changed
- Update dependencies
- Confirm compatibility with WordPress 6.6
#### Fixed
- Fix undefined variable $classNamePrefix for both error views

### [1.0.0]
#### Added
- Display name of group when it cannot be found
#### Changed
- Let backend do requests to API of Mobilizon instance for increased privacy
- Update dependencies
#### Fixed
- Fix displaying more than one block in the editor

### [0.11.5]
#### Changed
- Confirm compatibility with WordPress 6.5

### [0.11.4]
#### Changed
- Confirm compatibility with WordPress 6.4
- Update dependencies

### [0.11.3]
#### Fixed
- Clean up distributed files

### [0.11.2]
#### Changed
- Update dependencies
- Confirm compatibility with WordPress 6.3

### [0.11.1]
#### Fixed
- Revert minimum PHP version to 7.4 to allow some more time for upgrading PHP

### [0.11.0]
#### Changed
- Update dependencies
- Confirm compatibility with WordPress 6.2
#### Security
- Set minimum PHP version to oldest stable 8.0

### [0.10.1]
#### Changed
- Confirm compatibility with WordPress 6.1
- Update dependencies

### [0.10.0]
#### Added
- Add Gutenberg events list block
- Show loading indicator during request
#### Changed
- Set list style type to none and left padding to zero for all occurences
- Move shortcode usage description into installation section in `readme.txt`
- Update dependencies

### [0.9.1] - 2020-05-19
#### Fixed
- Fix WordPress compatibility version number

### [0.9.0] - 2020-05-19
#### Added
- Improve explanation of group name filter
#### Changed
- Update dependencies
- Confirm compatibility with WordPress 6.0
#### Fixed
- Fix displaying error message for the case the group is not found

### [0.8.0] - 2022-01-09
#### Added
- Add support for older browsers using babel
#### Changed
- Confirm compatibility with WordPress 5.9
- Update dependencies
#### Fixed
- Use ES modules correctly
- Trim events' location

### [0.7.0] - 2021-12-23
#### Added
- Add specific error message for the case the group is not found
- Add code formatter prettier
#### Changed
- Update dependencies
- Simplify build process
#### Fixed
- Fix Invalid DateTime on event end time being null
#### Security
- Set minimum PHP version to oldest stable 7.4

### [0.6.2] - 2021-08-24
#### Changed
- Update dependencies
#### Fixed
- Fix empty WordPress timezone_string option resulting in Invalid DateTime

### [0.6.1] - 2021-07-13
#### Changed
- Confirm compatibility with WordPress 5.8
- Update dependencies

### [0.6.0] - 2021-06-02
#### Added
- Optionally display the current offset as short name after the time via the general plugin settings
#### Changed
- Update dependencies
#### Fixed
- Capitalise Mobilizon name in description

### [0.5.0] - 2021-05-06
#### Added
- Localise dates based on the WordPress locale and time zone
#### Changed
- Clearly list features in `readme.txt` description
- Update dev dependencies c8, eslint, gulp-replace, webpack
#### Fixed
- Improve translatability

### [0.4.0] - 2021-04-20
#### Added
- Show events' location if set: `description` and `locality` fields
- Plugin icon
#### Changed
- Update dev dependencies eslint, jsdom, webpack

### [0.3.0] - 2021-04-05
#### Added
- Donation link to WordPress Plugin Directory sidebar and to `package.json`
- Cache requests for 2 minutes
- Set up ESLint static code analysis
#### Changed
- Update luxon dependency
- Update dev dependencies jsdom, webpack, webpack-cli

### [0.2.2] - 2021-03-10
#### Changed
- Confirm compatibility with WordPress 5.7
- Update graphql dependency
- Update dev dependencies jsdom, webpack, webpack-cli, webpack-stream

### [0.2.1] - 2021-01-15
#### Fixed
- Add missing backtick to `readme.txt`

### [0.2.0] - 2021-01-15
#### Added
- `changelog.txt`
- Changelog maintenance steps to `README.md`
- Link to Github repository in `readme.txt`
- Option to show events of a specific group by indicating its name
#### Changed
- Use same Markdown style in `README.md` as in other documents

### [0.1.0] - 2021-01-09
initial release
