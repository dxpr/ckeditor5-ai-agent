[![npm version](https://img.shields.io/npm/v/@dxpr/ckeditor5-ai-agent)](https://www.npmjs.com/package/@dxpr/ckeditor5-ai-agent)
[![license](https://img.shields.io/npm/l/@dxpr/ckeditor5-ai-agent)](https://opensource.org/licenses/MIT)
[![CKEditor 5](https://img.shields.io/badge/ckeditor-5-blue)](https://ckeditor.com/docs/ckeditor5/latest/framework/index.html)
[![typescript](https://img.shields.io/badge/code-typescript-blue)](https://www.typescriptlang.org/)

note: This project is not part of CKEditor premium, it is a free plugin created by DXPR

@dxpr/ckeditor5-ai-agent
=========================

# AI Agent for CKEditor 5

## 🤖 An AI-first user experience for content generation in CKEditor 5

### Overview

#### 🚀 Like ChatGPT but faster, and better at creating HTML content.

✍️ `AI Agent` is a CKEditor 5 plugin designed to integrate AI-assisted text generation within the CKEditor. The plugin allows users to interact with AI models like GPT-4o and many more to generate, modify, or enhance content directly within the editor.

🌐 `AI Agent` uses **retrieval-augmented generation (RAG)** and in-context learning to seamlessly integrate external web content into prompts.

🤖 Natively supports <!-- BEGIN_MODEL_COUNT -->625<!-- END_MODEL_COUNT --> models, with additional support for any self-hosted model via Ollama.

![image](https://github.com/dxpr/ckeditor5-ai-agent/blob/1.x/sample/images/toolbar-switching.gif)
Video of AI Agent returning optimal HTML structure based on what is available in the toolbar, when a user prompt is "incorrect". After switching the editor configuration from "Full HTML" to "Basic HTML," an unordered list is generated instead of a table, using bold and normal-weight text to simulate some table-like structure.

## Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [How to Use](#how-to-use)
- [Features](#features)
- [Usage examples](#usage-examples)
- [Configuration options](#configuration-options)
- [Developing the package](#developing-the-package)
- [Available scripts](#available-scripts)
- [License](#license)

## Installation

To install the `AI Agent` plugin in your CKEditor 5 setup:

1. Install the plugin via npm:

   ```bash
   npm install @dxpr/ckeditor5-ai-agent
   ```

## Configuration

The `AI Agent` plugin can be configured through the EditorConfig interface. Define model behavior, including type, temperature, and tokens.

Example configuration:

```typescript
ClassicEditor
    .create( document.querySelector( '#editor' ), {
        licenseKey: 'GPL',
        plugins: [ AiAgent, ... ],
        toolbar: [ 'aiAgentButton', 'aiAgentToneButton', ... ],
        aiAgent: {
            apiKey: 'YOUR_API_KEY',
            tonesDropdown: [
                {
                    label: 'Technical',
                    tone: 'Use technical language with precise terminology and detailed explanations.'
                },
                {
                    label: 'Casual',
                    tone: 'Write in a relaxed, conversational style using everyday language.'
                },
                {
                    label: 'Academic',
                    tone: 'Use formal academic language with proper citations and structured arguments.'
                }
            ]
        }
    } )
    .catch( error => {
        console.error( error );
    } );
```

## How to Use

- **Start a prompt with a slash command:** `/write about open source software`.
- **Create multiline prompts:** Use `Shift+Enter` to break your prompt into lines.
- **Add links for reference material**: Include links in your prompt, AI fetches and integrates their content (RAG).
- **No limit on links**: Add as many links as you need; referenced content is automatically trimmed to fit the AI's context window.
- **Use mid-sentence prompts**: Insert prompts in the middle of a sentence by clicking the AI button in the toolbar.
- **Cancel response streams**: Press "Cancel" to terminate a response stream immediately, ensuring no tokens are wasted.

### Basic Usage

Here are some examples of how to use the AI Agent plugin:

1. **Basic Command**
   ```
   /write about open source software
   ```

2. **Compile Command with URLs**
   ```
	/Create a best blog posts of the week blog, summarize each article in 100 words, add one image for every post, include read-more links:
	https://example.com/post-1
	https://example.com/post-2
   ```

You use shift+enter to add new line inside a single slash command.

AI Agent understands complex prompts and can handle complex HTML, here we ask for varied content structures with 3 levels of table nesting:

![image](https://github.com/dxpr/ckeditor5-ai-agent/blob/1.x/sample/images/nested-tables.gif)
Video of AI Agent rendering complex HTML structures fast, rendering tokens in real-time as they are sent by the model.

### Advanced Features

- **RAG-enabled retrieval:** Integrates web content into prompts dynamically.
- **In-context learning:** Automatically adapts responses based on surrounding content.
- **Context-aware prompts:** Auto-incorporates surrounding text for better response accuracy.
- **Multilingual-ready:** Supports CKEditor 5 language settings.
- **Real-time response streaming:** View generated content as it arrives.
- **Customizable responses:** Adjust formatting, HTML, tone, and content rules.
- **Dynamic context size:** Adapts based on cursor position and context limits.
- **Advanced controls:** Manage temperature, max tokens, and stop sequences.
- **Multiple AI model support:** Defaults to GPT-4o but configurable for others.
- **Moderation API support:** Adds content safety filters and moderation feedback.
- **Custom endpoints:** Use tailored AI APIs for specific needs.
- **Debug mode:** Detailed logs for troubleshooting.

## Configuration Options

The AiAgent plugin can be configured through the EditorConfig interface. Here are the configuration options available:

### General Settings

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `engine` | `AiEngine?` | `'openai'` | AI engine to use: 'anthropic', 'cerebras', 'deepseek', 'google', 'groq', 'mistralai', 'ollama', 'openai', 'openrouter', 'xai' |
| `model` | `string?` | `'gpt-4o'` | The AI model to use |
| `apiKey` | `string` | - | Your Open_AI key for authenticate |
| `temperature` | `number?` | `0.7` | Controls the randomness of the AI output. Must be between 0 and 2 |
| `maxOutputTokens` | `number?` | Model specific default from TOKEN_LIMITS | Maximum number of tokens the AI can generate in its response |
| `maxInputTokens` | `number?` | Model specific default from TOKEN_LIMITS | Maximum number of tokens allowed in the combined prompt and context |
| `stopSequences` | `Array<string>?` | `[]` | An array of stop sequences that will end the generation of content when encountered |
| `retryAttempts` | `number?` | `1` | The number of times to retry fetching the AI response if the initial request fails |
| `promptSettings` | `object?` | `{}` | Customize prompt components through `overrides` and `additions` |
| `promptSettings.overrides` | `Record<PromptComponentKey, string>?` | - | Replace default rules for specific components |
| `promptSettings.additions` | `Record<PromptComponentKey, string>?` | - | Add additional rules to specific components |
| `timeOutDuration` | `number?` | `120000` | The duration in milliseconds to wait before timing out the request |
| `contextSize` | `number?` | `75% of model's maxInputContextTokens` | Maximum context window size in tokens |
| `editorContextRatio` | `number?` | `0.3` | Upper limit of what portion of the context size is allocated for editor content |
| `endpointUrl` | `string?` | - | The URL of the AI endpoint (only required when using custom engines or proxies) |
| `debugMode` | `boolean?` | `false` | Enables debug mode for detailed logging |
| `streamContent` | `boolean?` | `true` | Enables streaming mode for responses |
| `showErrorDuration` | `number?` | `5000` | Duration in milliseconds for error message display |
| `moderationEnable` | `boolean?` | `false` | Enables content moderation for AI responses |
| `moderationKey` | `string?` | - | API key for content moderation service |
| `moderationDisableFlags` | `Array<ModerationFlagsTypes>?` | - | Array of moderation flags to disable |
| `commandsDropdown` | `Array<{ title: string; items: Array<{ title: string; command: string; }>; }>?` | Default menu with tone adjustment, content enhancement, and fix/improve commands | Specifies the commands available in the dropdown menu |
| `tonesDropdown` | `Array<{ label: string; tone: string; }>?` | - | Specifies the available tones for content generation, allowing users to select the desired tone for the AI's responses. Each tone can be associated with a specific instruction to adjust the AI's output style. |
| `defaultToneOfVoice` | `string \| number?` | - | Key or term ID of the tone that "Default tone" uses, for users who have not picked a tone. Matches a `tonesDropdown` item by its `tid`, or by its label in lowercase with underscores; without `tonesDropdown`, matches a built-in tone such as `professional`. |
| `contentScope` | `string?` | - | CSS selector that extends context gathering to include content from other CKEditor 5 instances found within the first matching ancestor element |
| `writesPerSecond` | `WritesPerSecond?` | 10 | Specifies the maximum number of writes the AI Agent can perform per second. This setting helps control the rate of content generation, allowing for smoother performance and better resource management during high-load scenarios. |
| `aiOutputSecurity` | `object?` | `{}` | Security settings to mitigate prompt injection data exfiltration attacks ([CVE-2025-32711](https://nvd.nist.gov/vuln/detail/CVE-2025-32711)) |
| `aiOutputSecurity.allowedDomains` | `string[]?` | `['promptahuman.com']` | Allowed domains for external URLs. Supports wildcards (`*.example.com`). Use `[]` to block all, `['*']` to allow all |

**Note:** Only whitelisted HTML tags are allowed. Dangerous elements are always removed.

### Messages from Your Endpoint

An endpoint of your own (`endpointUrl`) answers with server-sent events. Next to text in the format of OpenAI chat completions, the editor understands these messages:

| Message | What the editor does |
|---------|----------------------|
| `{"method": "agent/status", "params": {"status": "Planning the text"}}` | Shows the status in place of the text to come |
| `{"method": "agent/notice", "params": {"message": "..."}}` | Shows a warning, for example that web search is not available |
| `{"method": "agent/heartbeat"}` | Nothing visible: the time-out starts again |
| `{"error": {"status": 402, "message": "..."}}` | Keeps the text so far and shows the error that belongs to this HTTP status |

### Prompt Components
The plugin uses various prompt components to guide AI response generation. You can customize these through the `promptSettings` configuration.

#### Component Types

Each component can be customized using either `overrides` (to replace default rules) or `additions` (to add new rules):
- `htmlFormatting`: Rules for HTML generation
- `contentStructure`: Document structure guidelines
- `tone`: Language and tone settings
- `responseRules`: Core response generation rules
- `inlineContent`: Inline content handling rules
- `imageHandling`: Image element requirements
- `referenceGuidelines`: Rules for handling referenced content
- `contextRequirements`: Rules for context-aware generation

#### Default Values

##### Response Rules
```typescript
Generate a response that addresses the <TASK>
If <SELECTED_CONTENT> exists, use only that content to answer the <TASK>, ignoring additional <CONTEXT>.
```

##### HTML Formatting
```typescript
HTML Requirements:
<ALLOWED_TAGS>Use only these tags: a, blockquote, code, em, figcaption, h1, h2, h3, img, li, ol, p, pre, strong, table, td, tr, ul.</ALLOWED_TAGS>
<ALLOWED_CLASSES>Use only these classes: alert, alert-primary, card, badge, bg-primary.</ALLOWED_CLASSES>
Ensure proper tag nesting.
Use semantic HTML.
No inline styles.
First word must be HTML tag.
Output raw HTML without markdown code blocks (no ```html or ``` wrapping).
```

The `<ALLOWED_TAGS>` section is automatically populated with the list of HTML tags allowed in the editor, based on the editor's schema and the GeneralHtmlSupport configuration.

The `<ALLOWED_CLASSES>` section is automatically populated with either:
- A list of allowed CSS classes from the GeneralHtmlSupport configuration if any are defined
- Or a message indicating that no CSS classes should be used

These XML-like tags make it easier for the AI model to clearly identify the allowed elements and apply them correctly in the generated content.

##### Content Structure
```typescript
Organize information logically.
Use paragraphs.
Maintain consistent formatting.
```

##### Tone
```typescript
Professional, Clear
```

##### Image Handling
```typescript
Image Requirements:
Every <img> needs src and alt attributes.
Place images between content blocks, not inline with text.
Format src as: https://promptahuman.com/600x400@2x?bg_color=444444&text_color=ffffff&title=[file_name.png]&prompt=[Creative Brief in plain text, emoji allowed.].
Alt text must be descriptive. Creative brief = 10-20 words. File name respects picture type, image=jpg, animation=gif, video=mp4, etc.
```

##### Reference Guidelines
```typescript
Generate new text that flows naturally with <CONTEXT>.
Ensure requested percentage of new content.
```

##### Context Requirements
```typescript
Replace @@@cursor@@@ with content for <TASK>.
Return ONLY text replacing @@@cursor@@@ - surrounding text is READ-ONLY.
Never copy context text.
Verify zero duplication.
Analyze CONTEXT thoroughly.
Ensure response flows naturally.
Never include the string `@@@cursor@@@` in your response.
```

#### Customization Examples

Override default rules:
```typescript
ClassicEditor.create(document.querySelector('#editor'), {
    plugins: [AiAgent],
    aiAgent: {
        promptSettings: {
            overrides: {
                'htmlFormatting': `HTML Requirements:
Use only <p> and <strong> tags
Always wrap text in paragraphs
No nested elements allowed
Keep HTML structure minimal
Validate all markup`
            }
        }
    }
});
```

Add additional rules:
```typescript
ClassicEditor.create(document.querySelector('#editor'), {
    plugins: [AiAgent],
    aiAgent: {
        promptSettings: {
            additions: {
                'contentStructure': `
Keep paragraphs under 100 words
Start each section with a topic sentence
Use descriptive headings`
            }
        }
    }
});
```

### Configuring Tone Options

The `tonesDropdown` configuration option allows you to customize the available tones in the AI Agent tone dropdown menu. When configured, your custom tones will be added to the default "Default values" option.

Example configuration:

```typescript
ClassicEditor
    .create( document.querySelector( '#editor' ), {
        licenseKey: 'GPL',
        plugins: [ AiAgent, ... ],
        toolbar: [ 'aiAgentButton', 'aiAgentToneButton', ... ],
        aiAgent: {
            apiKey: 'YOUR_API_KEY',
            tonesDropdown: [
                {
                    label: 'Technical',
                    tone: 'Use technical language with precise terminology and detailed explanations.'
                },
                {
                    label: 'Casual',
                    tone: 'Write in a relaxed, conversational style using everyday language.'
                },
                {
                    label: 'Academic',
                    tone: 'Use formal academic language with proper citations and structured arguments.'
                }
            ]
        }
    } )
    .catch( error => {
        console.error( error );
    } );
```

To give users a default tone until they pick one, set `defaultToneOfVoice` to the tone's key: its `tid`, or its label in lowercase with underscores. The "Default tone" entry then shows the tone's name, for example "Default tone (Technical)", and uses its instruction:

```typescript
aiAgent: {
    tonesDropdown: [ /* as above */ ],
    defaultToneOfVoice: 'technical'
}
```

### Configuring Command Dropdown

The `commandsDropdown` configuration option allows you to define preset commands for transforming selected content. These commands are primarily designed to edit, enhance, or reformat existing content rather than generating new content from scratch.

Example configuration:

```typescript
ClassicEditor
    .create( document.querySelector( '#editor' ), {
        plugins: [ AiAgent, ... ],
        toolbar: [ 'aiAgentButton', ... ],
        aiAgent: {
            apiKey: 'YOUR_API_KEY',
            commandsDropdown: [
                {
                    title: 'Transform Content',
                    items: [
                        {
                            title: 'Summarize',
                            command: 'Summarize this text in 3 bullet points'
                        },
                        {
                            title: 'Simplify',
                            command: 'Rewrite this to be more concise and easier to understand'
                        }
                    ]
                }
            ]
        }
    } )
    .catch( error => {
        console.error( error );
    } );
```

### AI Output Security

Protects against prompt injection attacks that exfiltrate data via malicious URLs in AI-generated content ([CVE-2025-32711](https://nvd.nist.gov/vuln/detail/CVE-2025-32711)).

**Default behavior:** Only `promptahuman.com` allowed, all other external URLs blocked.

```typescript
aiOutputSecurity: {
    allowedDomains: ['unsplash.com', '*.mycdn.com', 'mycompany.com']  // [] blocks all, ['*'] allows all
}
```

## Development

This package uses Yarn as the package manager. Here are the main commands available for development:

### Building

```bash
# Build the distribution files
yarn build:dist

# Build TypeScript files
yarn ts:build

# Build DLL files
yarn dll:build

# Clear TypeScript generated files
yarn ts:clear
```

### Development Server

```bash
# Start development server
yarn start

# Serve DLL sample
yarn dll:serve
```

## Supported Models

<!-- BEGIN_MODEL_TABLE -->
#### DXAI

| | | | |
|---|---|---|---|
| kavya-m1 | kavya-m1-eu |  |  |

#### Google

| | | | |
|---|---|---|---|
| gemini-pro-latest | gemini-helium | lyria-4 | lyria-3.5 |
| lyria-3-pro-preview | lyria-3-clip-preview | gemma-4-31b-it | gemma-4-26b-a4b-it |
| gemini-transcribe-1 | gemini-robotics-er-2-preview | gemini-omni-flash-preview | gemini-omni-1.2-flash |
| gemini-omni-1.1-flash | gemini-flash-lite-latest | gemini-flash-latest | gemini-4-neon |
| gemini-4-hydrogen | gemini-4-helium | gemini-4-carbon | gemini-4-argon |
| gemini-3.8-flash | gemini-3.7-flash | gemini-3.6-flash | gemini-3.5-transcribe |
| gemini-3.5-flash-lite | gemini-3.5-flash | gemini-3.1-pro-preview-customtools | gemini-3.1-pro-preview |
| gemini-3.1-flash-tts-preview | gemini-3.1-flash-lite-preview | gemini-3.1-flash-lite | gemini-3-flash-preview |
| gemini-2.5-pro | gemini-2.5-flash-lite | gemini-2.5-flash | deep-research-preview-04-2026 |
| deep-research-max-preview-04-2026 | antigravity-preview-latest | antigravity-preview-09-2026 |  |

#### OpenAI

| | | | |
|---|---|---|---|
| gpt-live-1.2 | gpt-6.3-astra | gpt-6.3-astra-healthcare | gpt-6-luna-healthcare |
| gpt-6.1-terra-healthcare | gpt-live-1.1 | gpt-6.2-sol | gpt-6.2-sol-healthcare |
| gpt-6.2-astra-healthcare | gpt-6.2-astra | gpt-6.1-sol-healthcare | gpt-6-astra-healthcare |
| gpt-6.1-terra | gpt-6.1-sol | gpt-6-luna | gpt-6-sol |
| gpt-live-1 | gpt-6-astra | gpt-5.6-luna | gpt-5.6-terra |
| gpt-5.6-sol | chat-latest | gpt-5.5-pro-2026-04-23 | gpt-5.5-pro |
| gpt-5.5-2026-04-23 | gpt-5.5 | gpt-5.4-mini | gpt-5.4-mini-2026-03-17 |
| gpt-5.4-nano | gpt-5.4-nano-2026-03-17 | gpt-5.4 | gpt-5.4-pro-2026-03-05 |
| gpt-5.4-pro | gpt-5.4-2026-03-05 | gpt-5.3-codex | gpt-5.2-pro |
| gpt-5.2-pro-2025-12-11 | gpt-5.2 | gpt-5.2-2025-12-11 | gpt-5.1 |
| gpt-5.1-2025-11-13 | gpt-4.1-mini | gpt-4.1-mini-2025-04-14 | gpt-4.1 |
| gpt-4.1-2025-04-14 | gpt-4o-2024-11-20 | gpt-4o-2024-08-06 | gpt-4o-mini |
| gpt-4o-mini-2024-07-18 | gpt-4o |  |  |

#### Anthropic

| | | | |
|---|---|---|---|
| claude-sonnet-5-6 | claude-opus-5-6 | claude-fable-5-2 | claude-haiku-5-5 |
| claude-sonnet-5-5 | claude-opus-5-5 | claude-fable-5-1 | claude-opus-5 |
| claude-sonnet-5 | claude-fable-5 | claude-opus-4-8 | claude-opus-4-7 |
| claude-sonnet-4-6 | claude-opus-4-6 | claude-opus-4-5-20251101 | claude-haiku-4-5-20251001 |

#### Mistral AI

| | | | |
|---|---|---|---|
| codestral-2508 | deepseek-v4-1-flash-1017 | ministral-14b-latest | ministral-3b-latest |
| ministral-8b-latest | mistral-5-flash | mistral-5-nano | mistral-large-2512 |
| mistral-large-latest | mistral-medium-latest | mistral-small-2603 | voxtral-small-latest |
| zai-glm-5-3 | zai-glm-5-3-flash | zai-glm-5-4 |  |

#### Groq

| | | | |
|---|---|---|---|
| qwen/qwen3.8-27b | canopylabs/orpheus-v1-english | canopylabs/orpheus-arabic-saudi | openai/gpt-oss-120b |
| openai/gpt-oss-20b | allam-2-7b |  |  |

#### xAI

| | | | |
|---|---|---|---|
| grok-4.7 | grok-4.6 | grok-4.5 | grok-4.3 |
| grok-4.20-0309-non-reasoning | grok-4.20-0309-reasoning | grok-4.20-multi-agent-0309 |  |

#### OpenRouter

| | | | |
|---|---|---|---|
| aion-labs/aion-3.5 | aion-labs/aion-3.5-mini | aion-labs/aion-2.0 | aion-labs/aion-3.0 |
| aion-labs/aion-3.0-mini | aion-labs/aion-rp-llama-3.1-8b | amazon/ergo-1.0 | amazon/ergo-1.0:batch |
| amazon/ergo-1.0:tee | amazon/nova-2-lite-v1 | amazon/nova-lite-v1 | amazon/nova-micro-v1 |
| amazon/nova-pro-v1 | anthropic/claude-fable-5 | anthropic/claude-fable-5:batch | anthropic/claude-fable-5.1 |
| anthropic/claude-fable-5.1:batch | anthropic/claude-fable-5.2 | anthropic/claude-fable-5.2:batch | ~anthropic/claude-fable-latest |
| anthropic/claude-haiku-4.5 | anthropic/claude-haiku-4.5:batch | anthropic/claude-haiku-5.5 | anthropic/claude-haiku-5.5:batch |
| ~anthropic/claude-haiku-latest | anthropic/claude-mythos-5 | anthropic/claude-mythos-5.1 | anthropic/claude-mythos-5.2 |
| anthropic/claude-opus-4.1 | anthropic/claude-opus-4.1:batch | anthropic/claude-opus-4.5 | anthropic/claude-opus-4.5:batch |
| anthropic/claude-opus-4.6 | anthropic/claude-opus-4.6:batch | anthropic/claude-opus-4.7 | anthropic/claude-opus-4.7:batch |
| anthropic/claude-opus-4.8 | anthropic/claude-opus-4.8:batch | anthropic/claude-opus-5 | anthropic/claude-opus-5:batch |
| anthropic/claude-opus-5.5 | anthropic/claude-opus-5.5:batch | anthropic/claude-opus-5.6 | anthropic/claude-opus-5.6:batch |
| ~anthropic/claude-opus-latest | anthropic/claude-sonnet-4.5 | anthropic/claude-sonnet-4.6 | anthropic/claude-sonnet-4.6:batch |
| anthropic/claude-sonnet-5 | anthropic/claude-sonnet-5:batch | anthropic/claude-sonnet-5.5 | anthropic/claude-sonnet-5.5:batch |
| anthropic/claude-sonnet-5.6 | anthropic/claude-sonnet-5.6:batch | ~anthropic/claude-sonnet-latest | openrouter/auto-code |
| openrouter/auto | openrouter/auto-beta | baidu/ernie-5.5-flash-preview | baidu/ernie-light-dt-1.0-intl |
| openrouter/bodybuilder | bytedance-seed/seed-2-1-turbo | bytedance-seed/seed-2.0-lite | bytedance-seed/seed-2.0-mini |
| bytedance/ui-tars-1.5-7b | cohere/command-a | cohere/command-a-plus | cohere/command-r-08-2024 |
| cohere/command-r-plus-08-2024 | cohere/command-r7b-12-2024 | ~deepseek/deepseek-flash-latest | ~deepseek/deepseek-flash-latest:tee |
| ~deepseek/deepseek-pro-latest | deepseek/deepseek-chat | deepseek/deepseek-chat-v3-0324 | deepseek/deepseek-chat-v3.1 |
| deepseek/deepseek-v3.1-terminus | deepseek/deepseek-v3.2 | deepseek/deepseek-v3.2-exp | deepseek/deepseek-v4-flash |
| deepseek/deepseek-v4-flash-0731 | deepseek/deepseek-v4-flash-0731:batch | ~deepseek/deepseek-v4-flash-latest | deepseek/deepseek-v4-flash-vision-exp |
| deepseek/deepseek-v4-pro | deepseek/deepseek-v4-pro-0813 | deepseek/deepseek-v4.1-flash | deepseek/deepseek-v4.1-flash:batch |
| deepseek/deepseek-v4.1-flash-1017 | deepseek/deepseek-v4.1-flash-1017:batch | deepseek/deepseek-v4.1-flash-1017:tee | deepseek/deepseek-v4.1-flash-1214 |
| deepseek/deepseek-v4.1-flash-1214:batch | deepseek/deepseek-v4.1-flash-1214:tee | deepseek/deepseek-r1-0528 | elorian/glimpse |
| fireworks/ember-1 | openrouter/free | google/gemini-2.5-flash-lite | google/gemini-2.5-pro-preview |
| google/gemini-3-flash-preview | google/gemini-3-flash-preview:batch | google/gemini-3.1-flash-lite | google/gemini-3.1-flash-lite:batch |
| google/gemini-3.1-flash-lite-preview | google/gemini-3.1-pro-preview | google/gemini-3.1-pro-preview:batch | google/gemini-3.1-pro-preview-customtools |
| google/gemini-3.5-flash | google/gemini-3.5-flash:batch | google/gemini-3.5-flash-lite | google/gemini-3.5-flash-lite:batch |
| google/gemini-3.6-flash | google/gemini-3.6-flash:batch | google/gemini-3.7-flash | google/gemini-3.7-flash:batch |
| google/gemini-3.8-flash | google/gemini-3.8-flash:batch | google/gemini-4-argon | google/gemini-4-argon:batch |
| google/gemini-4-carbon | google/gemini-4-carbon:batch | google/gemini-4-hydrogen | google/gemini-4-hydrogen:batch |
| google/gemini-4-neon | google/gemini-4-neon:batch | ~google/gemini-carbon-latest | ~google/gemini-flash-latest |
| google/gemini-helium | google/gemini-helium:batch | ~google/gemini-helium-latest | ~google/gemini-neon-latest |
| google/gemini-omni-1.1-flash | google/gemini-omni-1.2-flash | ~google/gemini-pro-latest | google/gemma-2-27b-it |
| google/gemma-3-12b-it | google/gemma-3-27b-it | google/gemma-3-4b-it | google/gemma-4-26b-a4b-it |
| google/gemma-4-26b-a4b-it:free | google/gemma-4-26b-a4b-it:tee | google/gemma-4-31b-it | google/gemma-4-31b-it:free |
| google/gemma-4-31b-it:tee | google/lyria-3-clip-preview | google/lyria-3-pro-preview | google/lyria-4 |
| google/gemini-2.5-flash-image | google/gemini-3.1-flash-image-preview | google/gemini-3.1-flash-image | google/gemini-3.1-flash-lite-image |
| google/gemini-3.1-flash-lite-image:batch | google/gemini-nano-banana-2.1 | google/gemini-nano-banana-2.1:batch | google/gemini-nano-banana-3 |
| google/gemini-nano-banana-3:batch | google/gemini-3-pro-image-preview | google/gemini-3-pro-image | ibm-granite/granite-4.2-8b |
| inclusionai/ling-3.1-flash | inclusionai/ling-3.2-air | inclusionai/ling-3.2-flash | inclusionai/lingsante-3.1-air-vl |
| inference-net/schematron-v2-small | inference-net/schematron-v2-turbo | kt/midm-k-3.0-pro | liquid/lfm-2.5-24b-a2b |
| liquid/lfm-3-1.7b | liquid/lfm-3-1.7b:free | juice/juice-1 | meta-llama/llama-3.1-70b-instruct |
| meta-llama/llama-3.1-8b-instruct | meta-llama/llama-3.2-3b-instruct | meta-llama/llama-3.3-70b-instruct | meta-llama/llama-4-maverick |
| meta-llama/llama-4-scout | meta-llama/llama-guard-4-12b | meta/muse-ember | meta/muse-ember-1.1 |
| meta/muse-glimmer-1.5 | meta/muse-glimmer-30b | meta/muse-glimmer-30b:batch | meta/muse-spark-1.1 |
| meta/muse-spark-1.2 | meta/muse-spark-1.3 | meta/muse-spark-open | meta/muse-wonder |
| microsoft/phi-4 | minimax/minimax-m2.5 | minimax/minimax-m2.7 | minimax/minimax-m3 |
| minimax/minimax-m3:batch | minimax/minimax-m3.1-flash | minimax/minimax-m4 | mistralai/codestral-2508 |
| mistralai/codestral-2508:batch | mistralai/ministral-14b-2512 | mistralai/ministral-3b-2512 | mistralai/ministral-8b-2512 |
| mistralai/ministral-8b-2512:batch | mistralai/mistral-5-flash | mistralai/mistral-5-nano | mistralai/mistral-large-2512 |
| mistralai/mistral-large-2512:batch | mistralai/mistral-large-4-0 | mistralai/mistral-medium-3-5 | mistralai/mistral-medium-3-5:batch |
| mistralai/mistral-nemo | mistralai/mistral-small-24b-instruct-2501 | mistralai/mistral-small-3.1-24b-instruct | mistralai/mistral-small-3.2-24b-instruct |
| mistralai/mistral-small-2603 | mistralai/mistral-small-2603:batch | mistralai/pixtral-large-2502 | mistralai/voxtral-small-24b-2507 |
| moonshotai/kimi-k2.5 | moonshotai/kimi-k2.6 | moonshotai/kimi-k2.7-code | moonshotai/kimi-k3 |
| moonshotai/kimi-k3:batch | moonshotai/kimi-k3:tee | moonshotai/kimi-k3.1-pro | moonshotai/kimi-k3.1-pro:batch |
| moonshotai/kimi-k3.1-pro:tee | moonshotai/kimi-k3.2-flash | ~moonshotai/kimi-latest | ~moonshotai/kimi-latest:tee |
| ~moonshotai/kimi-pro-latest | ~moonshotai/kimi-pro-latest:tee | morph/morph-v3-fast | morph/morph-v3-large |
| morph/morph-v3-large:batch | motif-technologies/motif-3 | gryphe/mythomax-l2-13b | nex-agi/nex-ic |
| nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | nvidia/nemotron-3-super-120b-a12b | nvidia/nemotron-3-ultra-550b-a55b | nvidia/nemotron-3-ultra-550b-a55b:free |
| nvidia/nemotron-3.5-lightning | nvidia/nemotron-3.5-lightning:free | nvidia/nemotron-3.5-super-vl | nvidia/nemotron-3.5-super-vl:free |
| nvidia/switchyard | ~openai/gpt-astra-latest | openai/gpt-audio | openai/gpt-audio-mini |
| openai/gpt-chat-latest | ~openai/gpt-luna-latest | ~openai/gpt-mini-latest | ~openai/gpt-sol-latest |
| ~openai/gpt-terra-latest | openai/gpt-4.1 | openai/gpt-4.1:batch | openai/gpt-4.1-mini |
| openai/gpt-4.1-mini:batch | openai/gpt-4.1-nano | openai/gpt-4o | openai/gpt-4o-2024-05-13 |
| openai/gpt-4o-2024-08-06 | openai/gpt-4o-2024-11-20 | openai/gpt-4o:batch | openai/gpt-4o-mini |
| openai/gpt-4o-mini-2024-07-18 | openai/gpt-4o-mini:batch | openai/gpt-5 | openai/gpt-5-mini |
| openai/gpt-5-nano | openai/gpt-5.1 | openai/gpt-5.1:batch | openai/gpt-5.1-codex |
| openai/gpt-5.1-codex-max | openai/gpt-5.1-codex-mini | openai/gpt-5.2 | openai/gpt-5.2:batch |
| openai/gpt-5.2-chat | openai/gpt-5.2-pro | openai/gpt-5.2-pro:batch | openai/gpt-5.2-codex |
| openai/gpt-5.3-codex | openai/gpt-5.4 | openai/gpt-5.4:batch | openai/gpt-5.4-image-2 |
| openai/gpt-5.4-mini | openai/gpt-5.4-mini:batch | openai/gpt-5.4-nano | openai/gpt-5.4-nano:batch |
| openai/gpt-5.4-pro | openai/gpt-5.4-pro:batch | openai/gpt-5.5 | openai/gpt-5.5:batch |
| openai/gpt-5.5-pro | openai/gpt-5.5-pro:batch | openai/gpt-5.6-cyber | openai/gpt-5.6-luna |
| openai/gpt-5.6-luna:batch | openai/gpt-5.6-luna-pro | openai/gpt-5.6-luna-pro:batch | openai/gpt-5.6-sol |
| openai/gpt-5.6-sol:batch | openai/gpt-5.6-sol-pro | openai/gpt-5.6-sol-pro:batch | openai/gpt-5.6-terra |
| openai/gpt-5.6-terra:batch | openai/gpt-5.6-terra-pro | openai/gpt-5.6-terra-pro:batch | openai/gpt-6-astra |
| openai/gpt-6-astra:batch | openai/gpt-6-astra-pro | openai/gpt-6-astra-pro:batch | openai/gpt-6-luna |
| openai/gpt-6-luna:batch | openai/gpt-6-luna-pro | openai/gpt-6-luna-pro:batch | openai/gpt-6-sol |
| openai/gpt-6-sol:batch | openai/gpt-6-sol-pro | openai/gpt-6-sol-pro:batch | openai/gpt-6.1-sol |
| openai/gpt-6.1-sol:batch | openai/gpt-6.1-sol-pro | openai/gpt-6.1-sol-pro:batch | openai/gpt-6.1-terra |
| openai/gpt-6.1-terra:batch | openai/gpt-6.1-terra-pro | openai/gpt-6.1-terra-pro:batch | openai/gpt-6.2-astra |
| openai/gpt-6.2-astra:batch | openai/gpt-6.2-astra-pro | openai/gpt-6.2-astra-pro:batch | openai/gpt-6.2-cyber |
| openai/gpt-6.2-sol | openai/gpt-6.2-sol:batch | openai/gpt-6.2-sol-pro | openai/gpt-6.2-sol-pro:batch |
| openai/gpt-6.3-astra | openai/gpt-6.3-astra:batch | openai/gpt-oss-120b | openai/gpt-oss-120b:batch |
| openai/gpt-oss-20b | openai/gpt-oss-20b:batch | openai/gpt-oss-safeguard-20b | openrouter/fusion |
| openrouter/pareto-code | ~unbiased/pareto-latest | particle-ai/particle-1 | particle-ai/particle-1:free |
| perceptron/perceptron-mk1 | perceptron/perceptron-mk1.5 | perplexity/sonar | perplexity/sonar-deep-research |
| perplexity/sonar-pro | perplexity/sonar-pro-search | perplexity/sonar-reasoning-pro | prime-intellect/intellect-4 |
| prime-intellect/intellect-4:free | prism-ml/ternary-bonsai-2-27b | prism-ml/ternary-bonsai-2-9b | qwen/qwen-plus |
| qwen/qwen2.5-vl-72b-instruct | qwen/qwen3-14b | qwen/qwen3-235b-a22b-2507 | qwen/qwen3-30b-a3b |
| qwen/qwen3-30b-a3b-instruct-2507 | qwen/qwen3-32b | qwen/qwen3-coder-30b-a3b-instruct | qwen/qwen3-coder |
| qwen/qwen3-coder-flash | qwen/qwen3-coder-next | qwen/qwen3-next-80b-a3b-instruct | qwen/qwen3-vl-235b-a22b-instruct |
| qwen/qwen3-vl-30b-a3b-instruct | qwen/qwen3-vl-8b-instruct | qwen/qwen3.5-397b-a17b | qwen/qwen3.5-plus-02-15 |
| qwen/qwen3.5-plus-20260420 | qwen/qwen3.5-122b-a10b | qwen/qwen3.5-27b | qwen/qwen3.5-27b:tee |
| qwen/qwen3.5-35b-a3b | qwen/qwen3.5-9b | qwen/qwen3.5-flash-02-23 | qwen/qwen3.6-27b |
| qwen/qwen3.6-27b:tee | qwen/qwen3.6-35b-a3b | qwen/qwen3.6-flash | qwen/qwen3.6-plus |
| qwen/qwen3.7-flash | qwen/qwen3.7-max | qwen/qwen3.7-plus | qwen/qwen3.7-plus:batch |
| qwen/qwen3.8-2.4t-a95b | qwen/qwen3.8-27b | qwen/qwen3.8-27b:batch | qwen/qwen3.8-27b:tee |
| qwen/qwen3.8-flash | qwen/qwen3.8-max-0902 | qwen/qwen3.8-max-0902:batch | qwen/qwen3.8-max-prime |
| qwen/qwen3.8-omni-flash | qwen/qwen4-35b-a3b | qwen/qwen4-35b-a3b:batch | qwen/qwen4-35b-a3b:tee |
| qwen/qwen4-max | qwen/qwen-2.5-72b-instruct | qwen/qwen-2.5-coder-32b-instruct | radixark/daisyrose-27b |
| recursive/flint-v1.1:free | ~recursive/flint-latest:free | reflection/beam-1.0-501b-a23b | rekaai/reka-edge |
| rekaai/reka-flash-3 | relace/relace-apply-3 | relace/relace-search | ricursiveai/ripple-65b-preview |
| sakana/fugu-max | sakana/fugu-ultra | sakana/fugu-ultra-v2 | sakana/sakana-namazu |
| sao10k/l3-lunaris-8b | scaledown/extract | scaledown/summarize | scaledown/toolcall:free |
| scaledown/toolcall-fast | x-ai/grok-4.20 | x-ai/grok-4.20-multi-agent | x-ai/grok-4.3 |
| x-ai/grok-4.3:batch | x-ai/grok-4.5 | x-ai/grok-4.6 | x-ai/grok-4.6:batch |
| x-ai/grok-4.7 | x-ai/grok-4.7:batch | stepfun/step-3.7-flash | stepfun/step-5 |
| subquadratic/subq-savant-1.5 | tencent/hy-mt2-1.8b | tencent/hy-mt2-30b-a3b | tencent/hy-mt2-7b |
| tencent/hy4 | tencent/hy4-flash | tencent/hy4.1-flash | thedrummer/cydonia-24b-v4.1 |
| thedrummer/skyfall-36b-v2 | thedrummer/unslopnemo-12b | thinkingmachines/inkling | thinkingmachines/inkling-2-mini |
| thinkingmachines/inkling-2-mini:tee | thinkingmachines/inkling-2-small | thinkingmachines/inkling-2-small:tee | thinkingmachines/inkling-small:batch |
| tngtech/deepseek-r1t2-chimera | typesafe/jev-router | upstage/solar-mini-4-5 | upstage/solar-pro4 |
| upstage/solar-pro-4-contributor | cognitivecomputations/dolphin-mistral-24b-venice-edition | writer/palmyra-x5 | ~x-ai/grok-latest |
| xiaomi/mimo-v2.6-flash | xiaomi/mimo-v2.6-flash-mopd | xiaomi/mimo-v2.6-pro | xiaomi/mimo-v2.6-pro-ultraspeed |
| z-ai/glm-4.5-air | z-ai/glm-4.6 | z-ai/glm-4.6v | z-ai/glm-4.7 |
| z-ai/glm-4.7-flash | z-ai/glm-5 | z-ai/glm-5.1 | z-ai/glm-5.1:tee |
| z-ai/glm-5.2 | z-ai/glm-5.3 | z-ai/glm-5.3:batch | z-ai/glm-5.3:free |
| z-ai/glm-5.3:tee | z-ai/glm-5.3-flash | z-ai/glm-5.3-flash:batch | z-ai/glm-5.3-flash:tee |
| z-ai/glm-5.3-flashx | z-ai/glm-5.3-flashx-legal | z-ai/glm-5.3-prime | z-ai/glm-5.4 |
| z-ai/glm-5v-turbo | ~z-ai/glm-flash-latest | ~z-ai/glm-flash-latest:tee | ~z-ai/glm-latest |
| ~z-ai/glm-latest:free | ~z-ai/glm-latest:tee |  |  |

<!-- END_MODEL_TABLE -->
