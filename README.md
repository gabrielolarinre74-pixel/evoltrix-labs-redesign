# Evoltrix Labs · UI redesign

[Download the interactive demo](https://github.com/gabrielolarinre74-pixel/evoltrix-labs-redesign/releases/download/v1.0.0/Evoltrix-Labs.html) · [Design brief (PDF)](https://github.com/gabrielolarinre74-pixel/evoltrix-labs-redesign/releases/download/v1.0.0/Evoltrix-design-brief.pdf)

Open the downloaded HTML file in your browser. It includes the fonts, scripts and images and works offline.

An independent design study of [Evoltrix Labs](https://www.evoltrixlabs.com/). The studio’s live site and its application systems are separate. This is a frontend demo. Use fictional details only.

![Desktop preview](previews/desktop.png)

[Phone preview](previews/mobile.png) · [Design brief](PRODUCT.md)

## What to try

- Explore each service to see a sample project and its deliverables.
- In the order example, select Staff, approve the order, then return to Customer. Both views share the same local state.
- Open Careers, filter by experience, expand a role and preview an application with the sample résumé.
- Test contact validation and the small-screen navigation. The demo never sends messages, uploads files or signs anyone in.

## Running locally

Use Node.js 22.12 or later with npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and bundle. Use `npm run preview` to inspect the production build. The site uses relative paths and hash navigation for static hosting.

Run `npm run standalone` to generate the offline preview at `dist/Evoltrix-Labs.html`.

## Credits

Built with React, TypeScript, Vite and Ant Design. The six service symbols are original SVGs. Other controls use Lucide. Manrope is bundled locally under the SIL Open Font License.

The glass sculpture and illustrative studio scene are AI-generated. The studio scene does not depict actual employees. Service scenarios, client names and the sample roles are adapted from the public [studio](https://www.evoltrixlabs.com/) and [careers](https://www.evoltrixlabs.com/careers) pages. Client relationships have not been independently verified. Names and marks belong to their respective owners. This study does not represent an endorsement or an official recruitment channel.
