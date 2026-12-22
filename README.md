# prompt-fill

Tiny prompt templates for LLM apps: variables, defaults, if/else and each loops. Throws on missing variables.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install prompt-fill
```

## Usage

```js
import fill, { template, variables } from "prompt-fill";

fill("Hi {{user.name}}, answer in a {{tone | friendly}} tone.", { user: { name: "Ana" } });
// "Hi Ana, answer in a friendly tone."

fill("{{#if pro}}Detailed{{else}}Short{{/if}} answer.\n{{#each docs}}{{@index}}. {{this}}\n{{/each}}", { pro: true, docs: ["a", "b"] });

const ask = template("Summarize: {{text}}");   // reusable
variables("{{a}} {{b.c}}");                     // ["a", "b.c"]
```

A missing variable throws (so you never send `undefined` to a model). Pass `{ strict: false }` to leave it empty.

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
