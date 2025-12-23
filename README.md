# Checkout Flow Design

A modern, responsive, and accessible checkout flow implementation built with React, TypeScript, and Tailwind CSS. This project demonstrates a multi-step checkout process with state management, form validation, and smooth transitions.

## Tech Stack

- **Framework:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/) (Primitives), [Lucide React](https://lucide.dev/) (Icons)
- **Animations:** [Motion](https://motion.dev/) (formerly Framer Motion)

## Project Structure

```
src/
├── components/         # Step components (CartReview, Delivery, Payment, etc.)
│   ├── ui/             # Reusable UI components (Button, Input, etc.)
│   └── figma/          # Design specific assets/components
├── types.ts            # Shared TypeScript interfaces and types
├── App.tsx             # Main application controller and state manager
└── main.tsx            # Entry point
```

## Features

- **Multi-step Wizard:** Smooth navigation between Cart, Delivery, Address, Payment, and Review steps.
- **State Management:** Centralized state in `App.tsx` using typed `CheckoutData`.
- **Type Safety:** Comprehensive TypeScript definitions for all data models.
- **Responsive Design:** Optimized for mobile and desktop views using Tailwind CSS.
- **Accessibility:** Uses Radix UI primitives for accessible interactive elements.

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```

3.  **Build for production:**
    ```bash
    npm run build
    ```