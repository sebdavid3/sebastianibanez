# EVA-UI components

Copied from [EVA-UI](https://www.ff.bio/ui/evangelion) on 2026-12-15 and released there under the MIT License.

Changes made here:

- `shell.tsx` is a client component: it renders context providers exported by a client module, which fails from a server component.
- `fonts.ts` drops Geist (only Modern and Mono use it) and adds the site's Inter and JetBrains Mono.
- `system-map.tsx` draws larger nodes and text in maps with more than 24 nodes, so long names are not cut.
- `seven-seg.tsx` exports `SevenSegChar`.
