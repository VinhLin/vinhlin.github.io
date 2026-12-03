# Blog repository notes

Use this file as the maintenance guide for this Hugo repository. These details are specific to this codebase; keep them here rather than copying them into a reusable agent skill.

## Build and preview

- The site is a static Hugo site. `build_blog.ps1` builds Hugo output into `docs/`, then creates the Pagefind index under `docs/pagefind/`.
- The build uses `-D`, so draft posts are included. Do not commit, push, or deploy unless explicitly requested.
- The script anchors its working directory to `$PSScriptRoot`; do not add drive-specific paths.
- Build prerequisites: Hugo Extended and Node.js/npm (`npx pagefind`). On Windows, if PowerShell reports that the downloaded script is not digitally signed, see the PowerShell section below and README. A script cannot override execution policy before PowerShell has allowed it to start.
- Local preview on Vincent's Windows machine has used `172.16.20.18:1313`; this address is machine/network-specific, not a portable default.

## Hugo template conventions

- Hugo's `replace` function takes the input first, then the old and new strings. Use `{{ replace .Title "_" " " }}` or `{{ replace .LinkTitle "_" " " }}`. Do **not** pipe the value into `replace` with this argument order; that can produce `_` instead of a readable title.
- Normalize only the displayed label. Keep the original title/tag and permalink unchanged unless the content itself is being renamed intentionally.
- The article table of contents is currently rendered only for pages in `posts` whose `.WordCount` is greater than 900. Hugo builds it from Markdown headings via `.TableOfContents`.
- The header portrait source is `content/Image.jpg`; `layouts/partials/header.html` references it through `relURL`. Keep the image path and case consistent.

## Tags and AI workflow

- Detailed tags are per-article front matter (`tags`). Existing posts without that metadata do not acquire tags automatically. The archive's Embedded & IoT / Systems & DevOps / Security filters are separate topic groupings derived from the permalink path.
- AI is an authoring aid only: suggestions are reviewed by Vincent and stored in Markdown front matter/content before Hugo builds the static site. There is no runtime model call or reader-facing chatbot. Pagefind is static search, not AI search. See the AI section in `README.md`.

## PowerShell execution policy

- `build_blog.ps1` is unsigned; its build logic is not the cause of “not digitally signed.” For a trusted repository downloaded as a ZIP and blocked under `RemoteSigned`, run `Unblock-File -LiteralPath .\build_blog.ps1` once, then run the script normally. This removes the file's downloaded-from-Internet mark without changing the machine's policy.
- If `MachinePolicy` or `UserPolicy` enforces `AllSigned`, the script must be signed by a certificate trusted on that machine or the administrator must provide an approved method. Do not add an automatic policy bypass to the script.
