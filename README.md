# Ernest Yeboah — Portfolio

A responsive personal portfolio built with React and TypeScript. It presents Ernest’s work, skills, contact links, and downloadable resume.

## Features

- Home page with a profile introduction, resume button, project videos, and service cards.
- About page with skills and tools, plus interests and hobbies.
- Responsive navigation: full links on larger screens and an animated, keyboard-dismissible menu on mobile.
- Scroll-linked decorative ball animation that travels through the page, exits and re-enters at the Services section, impacts the footer’s “k”, and settles as the period after “Let’s talk”.
- Footer contact and social links, plus a large name watermark.
- Responsive layouts and reduced-motion handling for selected decorative animations.

## Tech stack

- React 19 and TypeScript
- Vite 8 with the React Compiler
- Tailwind CSS 4
- React Router for page navigation
- Framer Motion for scroll-linked and interactive motion
- AOS for entrance animations
- React Icons for social and interface icons

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check the project and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally after running the build command. |
| `npm run lint` | Run ESLint across the project. |

## Pages and navigation

- `/` — Home, including My Works, Services, and the contact footer.
- `/about` — About, skills and tools, and interests and hobbies.
- The Services and Contact navigation links scroll to their sections on Home. From another route, they navigate to Home and then scroll to the requested section.

When deploying to a static host, configure it to serve `index.html` for unknown paths so direct visits and refreshes at `/about` work with React Router.

## Project structure

```text
src/
  components/          Shared navigation, social links, and resume button
  utils/skillsData.ts  Shared service and skill group content
  views/
    Home/              Home page, work cards, services, scroll animation, footer, and styles
    About/             About page, skills section, and styles
  index.css            Global styles, design tokens, grid surfaces, and navbar styles
public/
  images/              Profile image, logos, and resume PDF
  videos/              Project preview videos
```

## Updating portfolio content

- **Skills and service groups:** edit `src/utils/skillsData.ts`. The same data is used by the Home Services section and the About skills section.
- **Projects:** edit the project entries and skill tags in `src/views/Home/WorksWrapper.tsx`.
- **Project videos:** place video files in `public/videos/` and reference them with root-relative paths such as `/videos/project.mp4`.
- **Profile image:** replace `public/images/profile.png` while keeping the filename, or update its reference in the Home and About components.
- **Resume:** replace `public/images/Ernest_Yeboah_Resume.pdf` while keeping that filename. The View CV button opens it in a new tab.
- **Colors and spacing:** adjust the CSS custom properties in `src/index.css`.
- **Scroll ball and footer impact:** the path is in `src/views/Home/ScrollBall.tsx`; the pause and k-letter bounce are in `src/views/Home/Footer.tsx`.

## Configuration

The site does not require environment variables or a backend service. Images, videos, and the resume are served from `public/`.
