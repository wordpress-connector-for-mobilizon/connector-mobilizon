# Connector for Mobilizon

Connector for Mobilizon allows you to display the upcoming events of [Mobilizon](https://joinmobilizon.org/), which is a federated event listing platform, on your WordPress website.

More details can be found in the [WordPress Plugin Directory](https://wordpress.org/plugins/connector-mobilizon/).

The current changelog can be found under [source/changelog.txt](source/changelog.txt).

This plugin uses [Mobilizon's GraphQL API](https://docs.joinmobilizon.org/contribute/graphql_api/).

## Event times

The block, shortcode and widget display event times in the WordPress site's time zone. To change it, go to **Settings → General → Timezone**. Choose a city such as Europe/Berlin to account for daylight saving time. For example, an event starting at 10:00 UTC appears at 11:00 in Berlin in January and at 12:00 in July.

## Translations

If you want to contribute to the translations, you can do so on [translate.wordpress.org](https://translate.wordpress.org/projects/wp-plugins/connector-mobilizon/).

## Development

### Setup

1. Make sure `npm` and `composer` are installed.
2. Run: `npm install`
3. Run: `composer install`

### Development build

1. Build: `npm run build-dev`
2. Make sure to keep `changelog.txt` up-to-date.

### Release procedure

1. Make sure `changelog.txt` is up-to-date.
2. Create a new section with a new version number.
3. Copy over the new section into `readme.txt`.
4. Update version number in all places: `node scripts/bump-version.js [patch|minor|major|<version>]`
5. Update the `package-lock.json`: `npm i --package-lock-only`
6. Build: `npm run build-prod`
7. Make sure screenshots are up-to-date.
8. Copy the built plugin into `/trunk` of SVN.
9. Create a new tag of the new version: `svn cp trunk tags/<version>`
10. Check the version number occurrences in both folders.
11. Make sure to handle exclamation and question marks in `svn status`.
12. Commit everything together to the release SVN: `svn ci -m "release version <version>"`
13. Commit the new version in git with the same message.
14. Push the new commit to the repository: `git push`
15. Tag the new version: `git tag v<version>`
16. Push the new tag to the repository: `git push --tags`
17. Append `-next` to the version number in all places: `node scripts/bump-version.js <version>-next`
18. Update the `package-lock.json`: `npm i --package-lock-only`
19. Commit: `git commit -am "prepare next release"`

### Other commands

- Run ESLint: `npm run eslint`
- Run JavaScript code coverage with tests: `npm run coverage`
- Delete build folder: `npm run clean`
- Update PHP dependencies: `composer update`
- Check for direct PHP dependency updates: `composer outdated --direct`
- Format code with prettier: `npm run format`
- Generate `vendor/autoload.php` file after creating new class: `composer dump-autoload`
- Run PHP tests: `composer test`
- Generate PHP test coverage HTML report: `composer test:coverage:html`
- Generate PHP test coverage report: `composer test:coverage:text`
