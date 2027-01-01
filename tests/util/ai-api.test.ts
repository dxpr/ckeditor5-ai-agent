import { describe, it, expect, afterEach } from 'vitest';
import { AIApi } from '../../src/util/ai-api.js';

describe( 'AIApi', () => {
	const originalFetch = window.fetch;

	afterEach( () => {
		window.fetch = originalFetch;
	} );

	/**
	 * Lets the service answer with the given messages and collects the result.
	 */
	async function read( ...messages: Array<unknown> ): Promise<{ chunks: Array<unknown>; error?: any }> {
		const lines = messages.map( message => `data: ${ typeof message === 'string' ? message : JSON.stringify( message ) }\n\n` );
		window.fetch = () => Promise.resolve( new Response( lines.join( '' ) ) );

		const api = new AIApi( { apiKey: '', baseURL: '/chat', engine: 'custom', editor: {} } as any );
		const chunks: Array<unknown> = [];
		try {
			const config = { temperature: undefined, 'max_tokens': 100, stop: [] };
			for await ( const chunk of api.fetchAIStream( 'model' as any, { system: '', user: '' }, config, new AbortController(), 0 ) ) {
				chunks.push( chunk );
			}
		} catch ( error ) {
			return { chunks, error };
		}
		return { chunks };
	}

	const word = ( content: string ) => ( { choices: [ { delta: { content } } ] } );

	it( 'reads text, status, notices and signs of life', async () => {
		const { chunks, error } = await read(
			{ method: 'agent/status', params: { status: 'Planning' } },
			{ method: 'agent/heartbeat', params: [] },
			{ method: 'agent/notice', params: { message: 'No web search' } },
			word( 'Hello' ),
			'[DONE]'
		);
		expect( error ).to.equal( undefined );
		expect( chunks ).to.deep.equal( [
			{ type: 'status', text: 'Planning' },
			{ type: 'heartbeat', text: '' },
			{ type: 'notice', text: 'No web search' },
			{ type: 'content', text: 'Hello' }
		] );
	} );

	it( 'keeps the text and reports the status when the answer breaks off', async () => {
		const { chunks, error } = await read( word( 'Hello' ), { error: { status: 402, message: 'No credit' } } );
		expect( chunks ).to.deep.equal( [ { type: 'content', text: 'Hello' } ] );
		expect( error.status ).to.equal( 402 );
		expect( error.message ).to.equal( 'No credit' );
	} );

	it( 'skips a line that is not JSON', async () => {
		const { chunks } = await read( '{"broken', word( 'Hello' ) );
		expect( chunks ).to.deep.equal( [ { type: 'content', text: 'Hello' } ] );
	} );
} );
