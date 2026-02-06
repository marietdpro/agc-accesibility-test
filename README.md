# Protected SvelteKit Template with Tone.js

A template project for creating password-protected web applications with SvelteKit and Tone.js audio capabilities, ready for deployment on Vercel.

## Features

- 🔒 Password protection for your content
- 🔊 Tone.js integration for audio synthesis and manipulation
- 💨 Tailwind CSS for quick, responsive styling
- 🚀 Ready for Vercel deployment
- 📊 Vercel Analytics included

## Getting Started

1. Create a new project using this template
   ```
   Click the "Use this template" button at the top of the repository
   Name your project whatever you want
   Select "Create a new repository"
   ```

2. Clone your new repository
   ```
   git clone https://github.com/yourusername/your-project-name.git
   cd your-project-name
   ```

3. Install dependencies
   ```
   npm install
   ```

4. Create a `.env` file in the root directory with your password:
   ```
   PASSWORD=yourpassword
   ```

5. Start the development server
   ```
   npm run dev
   ```

## Password Protection

This template includes a login page that requires a password before accessing the content. The password is stored in your `.env` file.

When deploying to Vercel, add the `PASSWORD` environment variable in your project settings.

## Using Tone.js

The template includes a basic Tone.js setup in `src/lib/stores/audioStore.ts`. To use audio features:

1. Initialize the audio context with a user interaction (e.g., button click)
2. Use the `audioStore` to manage the audio state

## Deployment

This project is configured for deployment on Vercel:

1. Push your code to a GitHub repository
2. Create a new project on Vercel and link your repository
3. Add your `PASSWORD` as an environment variable in the Vercel project settings
4. Deploy!
