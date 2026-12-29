# DermAssist Frontend

The prototype is implemented as a React 19 + TypeScript application built with Vite.

## Source layout

```text
src/
  app/                 Application shell, context, and shared workflow state
  assets/              Static image and icon assets
  api/                 Axios client and typed API DTOs
  components/          Shared navigation and safety components
  i18n/                English, Sinhala, and Tamil translations
  portals/
    landing/           Portal selection and app launch
    public/screens/    Guided capture, questionnaire, results, and clinic finder
    hospital/          Registration and clinical workspace
      components/      Patient registry, capture, comparison, and referral panels
  features/prototype/  Prototype seed data
  shared/              Shared TypeScript domain types
  index.css            Global styles and prototype visuals
  main.tsx             React entry point
```

Tailwind utility classes and the Inter font are loaded from their existing CDN sources in `index.html`.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` to type-check and create the production bundle.
