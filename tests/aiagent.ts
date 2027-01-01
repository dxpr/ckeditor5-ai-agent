import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ClassicEditor, Essentials, Paragraph } from 'ckeditor5';
import AiAgent from '../src/aiagent.js';

describe( 'AiAgent', () => {
	const originalFetch = window.fetch;
	const encoder = new TextEncoder();
	const names = [ 'start', 'success', 'failure', 'cancel' ];
	let domElement: HTMLElement, editor: ClassicEditor;
	let events: Array<{ name: string; detail: any }>;

	const record = ( event: Event ) => {
		events.push( { name: event.type.split( ':' ).pop()!, detail: ( event as CustomEvent ).detail } );
	};

	const message = ( data: unknown ) => encoder.encode( `data: ${ JSON.stringify( data ) }\n\n` );
	const word = ( content: string ) => message( { choices: [ { delta: { content } } ] } );

	/**
	 * Lets the service answer with a stream that ends when `done` resolves or the request is aborted.
	 */
	function answer( chunks: Array<Uint8Array>, done: Promise<unknown> = Promise.resolve() ): void {
		window.fetch = ( url, options ) => Promise.resolve( new Response( new ReadableStream( {
			async start( controller ) {
				chunks.forEach( chunk => controller.enqueue( chunk ) );
				options?.signal?.addEventListener( 'abort', () => {
					controller.error( new DOMException( 'Aborted', 'AbortError' ) );
				} );
				await done;
				controller.close();
			}
		} ) ) );
	}

	/**
	 * Sends a prompt from the menu, the way a writer does.
	 */
	function send(): void {
		const button = document.querySelector( '.ck-ai-commands-list .ck-splitbutton__arrow' ) as HTMLElement;
		button.click();
		const field = document.querySelector( '.ck-ai-commands-list textarea' ) as HTMLTextAreaElement;
		field.value = 'Write a greeting';
		field.dispatchEvent( new Event( 'input' ) );
		( document.querySelector( '.ck-ask-ai-to-edit-button' ) as HTMLElement ).click();
	}

	async function generate(): Promise<void> {
		send();
		await expect.poll( () => events.length ).to.equal( 2 );
	}

	const notice = () => document.querySelector( '#gpt-error' )?.textContent ?? '';

	beforeEach( async () => {
		events = [];
		names.forEach( name => document.addEventListener( `dxpr:ai:generation:${ name }`, record ) );
		domElement = document.createElement( 'div' );
		document.body.appendChild( domElement );
		editor = await ClassicEditor.create( domElement, {
			licenseKey: 'GPL',
			plugins: [ Essentials, Paragraph, AiAgent ],
			toolbar: [ 'aiAgentButton' ],
			aiAgent: { engine: 'dxai', endpointUrl: '/chat', retryAttempts: 0 }
		} as any );
	} );

	afterEach( async () => {
		window.fetch = originalFetch;
		names.forEach( name => document.removeEventListener( `dxpr:ai:generation:${ name }`, record ) );
		await editor.destroy();
		domElement.remove();
	} );

	it( 'loads and adds its button to the toolbar', () => {
		expect( editor.plugins.get( 'AiAgent' ) ).to.be.an.instanceof( AiAgent );
		expect( editor.ui.componentFactory.has( 'aiAgentButton' ) ).to.equal( true );
	} );

	it( 'writes the answer and reports the start and the success, without the prompt', async () => {
		answer( [ word( '<p>Good ' ), message( { method: 'agent/heartbeat', params: [] } ), word( 'morning</p>' ) ] );
		await generate();
		expect( editor.getData() ).to.contain( 'Good morning' );
		expect( events.map( event => event.name ) ).to.deep.equal( [ 'start', 'success' ] );
		expect( events[ 0 ].detail ).to.have.all.keys( 'model', 'promptLength' );
		expect( events[ 1 ].detail.outputWordCount ).to.equal( 2 );
		expect( JSON.stringify( events ) ).not.to.contain( 'Write a greeting' );
	} );

	it( 'shows a notice of the service and keeps writing', async () => {
		answer( [ message( { method: 'agent/notice', params: { message: 'No web search' } } ), word( '<p>Hello</p>' ) ] );
		await generate();
		expect( notice() ).to.contain( 'No web search' );
		expect( editor.getData() ).to.contain( 'Hello' );
	} );

	it( 'explains a limit of the service', async () => {
		window.fetch = () => Promise.resolve( new Response( '{"error":{"message":"Slow down"}}', { status: 429 } ) );
		await generate();
		expect( notice() ).to.contain( 'Too many requests' );
		expect( events.map( event => event.name ) ).to.deep.equal( [ 'start', 'failure' ] );
		expect( events[ 1 ].detail.errorCode ).to.equal( 429 );
	} );

	it( 'explains a limit that is reached halfway and keeps the text', async () => {
		answer( [ word( '<p>Good morning</p>' ), message( { error: { status: 429, message: 'Slow down' } } ) ] );
		await generate();
		expect( notice() ).to.contain( 'Too many requests' );
		expect( editor.getData() ).to.contain( 'Good morning' );
	} );

	it( 'reports a cancel instead of a success or failure', async () => {
		answer( [ word( '<p>Good</p>' ) ], new Promise( () => {} ) );
		send();
		await expect.poll( () => document.querySelector( '.ck-cancel-request-button' ) ).not.to.equal( null );
		( document.querySelector( '.ck-cancel-request-button' ) as HTMLElement ).click();
		await expect.poll( () => events.length ).to.equal( 2 );
		expect( events.map( event => event.name ) ).to.deep.equal( [ 'start', 'cancel' ] );
		expect( events[ 1 ].detail ).to.have.all.keys( 'model', 'promptLength', 'cancelDurationMs' );
		expect( notice() ).to.equal( '' );
	} );
} );
