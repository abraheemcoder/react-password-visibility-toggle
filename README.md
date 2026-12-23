# Password Visibility Toggle

A lightweight, responsive password visibility toggle application built with React and Tailwind CSS. It allows users to securely enter their passwords and switch between visible and hidden input states with a simple, interactive button.

This project demonstrates practical React fundamentals, including state management, controlled components, event handling, and reusable UI components.

## Live Demo

- **Vercel:** [View Live Demo](https://react-password-visibility-toggle-01.vercel.app/)
- **Netlify:** [View Live Demo](https://react-password-visibility-toggle.netlify.app/)

## Features

- **Toggle Password Visibility:** Show or hide passwords using interactive eye and eye-off icons.
- **React State Management:** Manage password visibility using the `useState` hook.
- **Controlled Input:** Keep the password input synchronized with React state.
- **Responsive Design:** Optimized for different screen sizes.
- **Interactive UI:** Smooth transitions, focus states, and visual feedback.
- **Accessibility:** Properly labeled input and keyboard-accessible toggle button.
- **Reusable Component:** Encapsulated password visibility functionality in a dedicated component.

## Technologies Used

| Technology        | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| React 19          | UI development and component-based architecture |
| JavaScript (ES6+) | Application logic                               |
| Tailwind CSS v4   | Styling and responsive design                   |
| Lucide React      | Interface icons                                 |
| Vite              | Development server and build tooling            |
| pnpm              | Package management                              |
| ESLint            | Code quality and linting                        |
| Prettier          | Code formatting                                 |

## Project Structure

```text
react-password-visibility-toggle/
├── public/
├── src/
│   ├── components/
│   │   └── PasswordVisibility.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
└── vite.config.js
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/installation)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/abraheemcoder/react-password-visibility-toggle.git
```

**2. Navigate to the project directory**

```bash
cd react-password-visibility-toggle
```

**3. Install dependencies**

```bash
pnpm install
```

**4. Start the development server**

```bash
pnpm dev
```

Open the local URL displayed in your terminal to access the application.

## Available Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Start the development server         |
| `pnpm build`        | Create an optimized production build |
| `pnpm preview`      | Preview the production build locally |
| `pnpm lint`         | Check code for ESLint issues         |
| `pnpm lint:fix`     | Automatically fix ESLint issues      |
| `pnpm format`       | Format files using Prettier          |
| `pnpm format:check` | Check code formatting                |
| `pnpm check`        | Run project quality checks           |

## Key Learnings

This project helped strengthen my understanding of:

- React component architecture and reusability.
- State management with the `useState` hook.
- Controlled inputs and dynamic input types.
- Event handling and conditional rendering.
- Integrating third-party icon libraries.
- Styling interactive states with Tailwind CSS.
- Building responsive user interfaces.
- Maintaining code quality with ESLint and Prettier.

## Author

**Abdul Raheem Ahmed**

Frontend Developer | Aspiring Full Stack Developer

- **GitHub:** [@abraheemcoder](https://github.com/abraheemcoder)

---

If you find this project useful, consider giving it a ⭐ on GitHub.

**Built with React and Tailwind CSS.**
