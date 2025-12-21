This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Structure (FSD Architecture)

The project follows Feature-Sliced Design (FSD) architecture:

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout (uses src/layouts/root-layout.tsx)
│   └── page.tsx           # Home page (uses src/page-components/home-page.tsx)
└── src/                    # Source code directory
    ├── layouts/           # Layout components used in layout.tsx files
    │   └── root-layout.tsx
    ├── page-components/   # Page components used in page.tsx files
    │   └── home-page.tsx
    ├── widgets/           # Widget components
    ├── features/          # Feature components
    └── shared/            # Shared reusable code
        ├── base-components/   # shadcn/ui components (auto-generated)
        ├── lib/               # Utilities and stores
        │   ├── utils.ts       # Utility functions (cn, etc.)
        │   └── store.ts       # Zustand store
        └── types/             # TypeScript types
            └── api.d.ts       # Auto-generated API types from Swagger
```

## Getting Started

First, install dependencies:

```bash
npm install
# or
yarn install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3500](http://localhost:3500) with your browser to see the result.

## Features

### shadcn/ui Components

Components from shadcn/ui are automatically installed to `src/shared/base-components/`. Use the shadcn CLI as usual:

```bash
npx shadcn@latest add button
```

### Zustand Store

State management is handled by Zustand. The store is located at `src/shared/lib/store.ts`.

### API Types Generation

To generate TypeScript types from your Swagger API:

1. Make sure your API server is running on `http://localhost:3500`
2. Run:

```bash
npm run generate:types
```

This will fetch the Swagger JSON from `http://localhost:3500/api/swagger-json` and generate types in `src/shared/types/api.d.ts`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
