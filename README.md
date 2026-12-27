# Template Tale Flow (Resume Enhancer)

A modern, AI-powered resume builder application built with React, TypeScript, and Vite. This application helps users create professional resumes and enhances their content using advanced AI processing via the Groq API.

## 🚀 Features

- **AI-Powered Enhancement**: Utilizes the Groq API to improve the wording of your summary and descriptions, without adding facts you did not write.
- **Interactive Resume Builder**: A user-friendly interface to easily input and manage resume data (personal info, experience, education, skills, etc.).
- **Real-time Preview**: See your resume updates in real-time as you edit.
- **Modern UI/UX**: Built with Shadcn UI and Tailwind CSS for a sleek, responsive, and accessible design.
- **PDF Export**: Generate high-quality PDF versions of your resume for immediate use.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (based on Radix UI)
- **State Management**: React Context / Hooks
- **Data Fetching/AI**: [Groq SDK](https://console.groq.com/docs/libraries)
- **Forms**: React Hook Form + Zod validation
- **PDF Generation**: the browser's own Save as PDF

## 📦 Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory.

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory of the project and add your Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```
   > **Note**: Do not add a `VITE_` prefix, because that would expose the key in the browser. On Vercel, add `GROQ_API_KEY` under the project's Environment Variables and redeploy.
   >
   > `npm run dev` does not run the AI endpoint (`api/enhance.ts`). To test it locally, use `npx vercel dev`.
   >
   > You can get an API key from the [Groq Console](https://console.groq.com/).

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## 📜 Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run preview`: Preview the production build locally.
- `npm run lint`: Run ESLint to check for code quality issues.
