# Michael Black's Personal Website

A modern, responsive personal website built with React, TypeScript, and Tailwind CSS. The website features a dynamic resume, a project section, and a list of crosswords I've constructed.

## Features

- **Dynamic Resume**
  - Filterable by area of focus
  - Expandable sections with rich text descriptions
  - Timeline-based layout with visual indicators
  - Responsive design for all screen sizes

  **Dark Mode**


## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Vite

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/michael-black.com.git
   cd michael-black.com
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```
   Every page (including each crossword) is pre-rendered to static HTML in `build/client`,
   along with `sitemap.xml` and `robots.txt`. Preview it with `npm run preview`.

## Pre-rendering and SEO

The site uses React Router's framework mode with `ssr: false` and a `prerender` list
(`react-router.config.ts`). Routes live in `src/routes.ts`; each route module in `src/routes/`
exports a `meta` function for its title, description and canonical URL. New crosswords added to
`src/data/crosswords.ts` are pre-rendered automatically.

Because pages are rendered at build time, code that touches `window`, `document` or
`localStorage` must run inside `useEffect` or an event handler, not during render.

## Contact details

Email and phone are never in the HTML or JS in readable form. They're stored reversed and
base64-encoded in `src/components/ContactLink.tsx` and decoded in the browser (the phone number
only on click). To change one, run `btoa([...'new@value.com'].reverse().join(''))` in a browser
console and paste the result into `CONTACTS`.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── routes/        # Route modules (page + meta tags)
├── pages/         # Page components
├── data/          # Data stores
├── types/         # TypeScript type definitions
└── assets/        # Static assets
```

## Deployment

The website is configured for deployment on Netlify (`netlify.toml`: build with `npm run build`, publish `build/client`). Unknown URLs are served the client-side app with a real 404 status via `public/_redirects`.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite](https://vitejs.dev/)