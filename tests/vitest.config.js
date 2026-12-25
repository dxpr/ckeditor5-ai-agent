import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

// The tests run in a real browser, against the CKEditor release that DXPR Builder ships.
// They have their own package.json, because the CKEditor 47.7 that the build needs
// only starts with a commercial license key.
const path = name => fileURLToPath( new URL( name, import.meta.url ) );

export default defineConfig( {
	plugins: [ {
		name: 'svg-as-text',
		enforce: 'pre',
		async load( id ) {
			if ( id.endsWith( '.svg' ) ) {
				return `export default ${ JSON.stringify( await readFile( id, 'utf8' ) ) }`;
			}
		}
	} ],
	resolve: {
		alias: [ {
			find: /^ckeditor5(\/src\/[\w-]+\.js)?$/,
			replacement: path( './node_modules/ckeditor5/dist/browser/ckeditor5.js' )
		} ]
	},
	server: { fs: { allow: [ path( '..' ) ] } },
	test: {
		include: [ '**/*.ts' ],
		browser: {
			enabled: true,
			headless: true,
			screenshotFailures: false,
			provider: playwright(),
			instances: [ { browser: 'chromium' } ]
		}
	}
} );
