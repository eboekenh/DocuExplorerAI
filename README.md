# DocuWeb Explorer

Read a document as a web page, select any part of it and ask a question. The answer appears as a card inside the text, right where you are reading.

**Live demo:** https://docuexplorerai.netlify.app/

The demo needs no account. For AI answers you enter your own Gemini key, which stays in your browser tab.

**Interface:** English, Turkish, German

## Why

When I read a difficult text, I copy words into another window and lose my place. This app keeps the explanation next to the sentence it belongs to.

## What it does

- Opens `.txt`, `.docx` and `.odt` files, including tables
- Explains or simplifies the selected text, or answers your own question, and shows web sources when Google returns them
- Keeps several explanations in one document
- Exports notes as Markdown, HTML or JSON, and the whole session as a file you can open again
- Optional: sign in, automatic saving and a document history with your own Supabase project

## Decisions

| Decision | Reason | Cost |
| --- | --- | --- |
| Visitors use their own Gemini key | Everything in a published web page can be read, so a shared key would be public | One more step before the first answer |
| The key is kept for the tab only | It is gone after closing, also on a shared computer | It has to be entered again next time |
| The demo opens without sign in | A visitor sees the product immediately | Nothing is saved in the demo |
| Answers fall back to no web search when its limit is reached | An answer without sources is better than none | Sources are sometimes missing |

## Privacy

The document stays in your browser. Only when you ask a question are the selected text and your question sent to Google, with your key.

## Run it

```bash
git clone https://github.com/eboekenh/DocuExplorerAI.git
cd DocuExplorerAI
npm install
npm run dev
```

This starts the demo. For sign in and saving, create a Supabase project, run `supabase-schema.sql` there, copy `.env.example` to `.env.local` and fill in the two Supabase values. Keys for Gemini and Hugging Face in `.env.local` work with `npm run dev` only and are never part of a build.

## Structure

| File | Content |
| --- | --- |
| `src/App.jsx` | The app: reading files, questions, cards, export |
| `src/aiKey.js` | The visitor's key |
| `src/main.jsx` | Sign in, or the direct start of the demo |
| `src/supabaseClient.js` | Database connection, if there is one |
| `supabase-schema.sql` | Tables and row level security |
| `docs/` | User manual, test plan and technical notes from the first version |

Built with React, Vite, Tailwind CSS, Supabase and the Gemini API.

## Known limits

- There are no automated tests yet. The demo was checked in a browser with simulated AI answers.
- `src/App.jsx` is large and should be split.
- The text in tables cannot be annotated.

## License

Source available, not open source. You may read and evaluate the code; other use needs permission. See [LICENSE](LICENSE).
