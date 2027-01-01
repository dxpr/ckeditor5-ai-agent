import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
	removeLeadingSpaces,
	extractEditorContent
} from '../../src/util/text-utils.js';
import { ClassicEditor, Paragraph } from 'ckeditor5';

describe( 'text-utils', () => {
	describe( 'removeLeadingSpaces', () => {
		it( 'should remove leading spaces from text', () => {
			const input = '    test text';
			expect( removeLeadingSpaces( input ) ).to.equal( 'test text' );
		} );
	} );

	describe( 'extractEditorContent', () => {
		let domElement: HTMLElement, editor: ClassicEditor;

		beforeEach( async () => {
			domElement = document.createElement( 'div' );
			document.body.appendChild( domElement );

			editor = await ClassicEditor.create( domElement, {
				licenseKey: 'GPL',
				plugins: [
					Paragraph
				]
			} );
		} );

		afterEach( () => {
			domElement.remove();
			return editor.destroy();
		} );

		it( 'should extract content with correct size', () => {
			const input = 'This is a test sentence. Another sentence here.';
			const result = extractEditorContent( input, 20, false, editor );
			expect( result.length ).to.be.lessThanOrEqual( 20 * 4 );
		} );
	} );
} );
