# ErasLang Compiler

The ErasLang Compiler IDE - A web-based development environment for the ErasLang programming language.

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```
   This uses Vite (API routes won't work in this mode).
   
   For testing API endpoints with full Vercel serverless function support, use:
```bash
npm run dev:vercel
```
   This will start Vercel dev server which handles both the ErasLang Compiler and API routes.

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```
