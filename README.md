# HomeMaestro

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: lts/iron -> v20.19.5

## Getting Started

### 1. Install project Node version

Using `nvm` you can run the following"

```bash
nvm use
```

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 7. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking


## Project Structure

```
src/
├── core/
│   └── entities/          # TypeScript interfaces and types
├── data/
│   ├── repositories/      # Data access layer (Will be implemented soon)
│   ├── services/          # Business logic services (Will be implemented soon)
├── presentation/
│   ├── components/        # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   └── pages/            # Page components
├── App.tsx               # Main app component
├── main.tsx             # App entry point
└── index.css            # Global styles
```

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons by [Lucide](https://lucide.dev)
