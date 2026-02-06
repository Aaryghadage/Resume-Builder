# Resume Forge 🚀

![Astro](https://img.shields.io/badge/Astro-5.0-orange?style=flat&logo=astro)
![React](https://img.shields.io/badge/React-18-blue?style=flat&logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-cyan?style=flat&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

> **Resume Forge** is a futuristic, standalone resume builder application designed with a neon-glassmorphism aesthetic. Built for speed and visual impact, it allows users to craft professional resumes with real-time preview and PDF export capabilities.

## ✨ Features

- **Futuristic UI**: Immersive Glassmorphism design with neon accents and smooth animations.
- **Real-time Preview**: See your resume update instantly as you type.
- **Interactive Forms**:
  - **Personal Info**: Profile details and contact info.
  - **Experience**: Add multiple job roles with descriptions.
  - **Education**: Track your academic journey.
  - **Skills**: Visual sliders for skill proficiency.
- **PDF Export**: High-quality download powered by `html2pdf.js`.
- **Local Persistence**: Your data is saved locally so you don't lose progress on refresh.
- **Responsive**: Fully optimized for diverse screen sizes.

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + `tailwindcss-animate`
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Aaryghadage/Resume-Builder.git
    cd Resume-Builder
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to `http://localhost:4321` (or the port shown in your terminal).

## 📂 Project Structure

```
src/
├── components/
│   ├── ResumeBuilder/      # Core builder logic & forms
│   │   ├── forms/          # Input forms (Education, Experience, etc.)
│   │   ├── BuilderApp.tsx  # Main application container
│   │   ├── EditorPanel.tsx # Left panel for editing
│   │   ├── PreviewPanel.tsx# Right panel for live preview
│   │   └── ResumeTemplate.tsx # The actual resume design
│   └── ui/                 # Reusable UI components (buttons, inputs, sliders)
├── pages/                  # Astro pages (entry point)
├── store/                  # Zustand state store
└── styles/                 # Global CSS & Tailwind layers
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
