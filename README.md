# Black Llama Tours and Travels

A static, frontend-only website for Black Llama Tours and Travels, built with Vite, TypeScript, Tailwind CSS, GSAP, and Lenis.

## Project Structure

This project is organized into single-responsibility modules to ensure maintainability:
- \`src/main.ts\`: Entry point that imports styles, mounts sections, and initializes animations.
- \`src/data/tours.ts\`: The single source of truth for all tour package data.
- \`src/lib/contactLinks.ts\`: Utility functions for generating tel/sms links across the site.
- \`src/sections/\`: Individual page sections (Hero, About, Tours, etc.).
- \`src/components/\`: Reusable UI elements (Navbar, TourCard, FilterBar).
- \`src/styles/base.css\`: Tailwind directives and custom CSS.

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Build for production:
   \`\`\`bash
   npm run build
   \`\`\`
   This will output the static site to the \`dist/\` directory, ready to be deployed to Netlify.

## Editing Content

- **Tours Data:** To add, edit, or remove tour packages, modify the array in \`src/data/tours.ts\`. The tours section will automatically update its filter buttons and cards.
- **Contact Info:** To update the business phone number or email, edit the constants at the top of \`src/lib/contactLinks.ts\`. All CTA buttons across the site will reflect the change automatically.
