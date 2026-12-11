import {defineConfig} from 'oxfmt';

export default defineConfig({
    tabWidth: 4,
    bracketSpacing: false,
    singleQuote: true,
    printWidth: 100,
    sortPackageJson: false,
    ignorePatterns: ['package-lock.json', '*.md', 'dist', 'node_modules'],
});
