# California Website - React Version

A modern React application showcasing California tourism information, converted from the original HTML/CSS/JS website.

## Features

- **Responsive Design**: Mobile-first approach with breakpoints for all device sizes
- **React Router**: Client-side routing between pages
- **TypeScript**: Full type safety and better development experience
- **Form Validation**: Contact form with email confirmation validation
- **Modern UI**: Clean, accessible design with California-themed color scheme

## Pages

- **Home**: California overview with geography, history, and attractions
- **Sacramento**: Capital city information and attractions
- **Los Angeles**: Entertainment capital details
- **San Diego**: "America's Finest City" information
- **Contact**: Contact form with validation and FAQ section

## Tech Stack

- React 19.1.1 with TypeScript
- Vite 7.1.7 for build tooling
- React Router for navigation
- CSS3 with responsive design
- Form validation with TypeScript interfaces

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd california-react
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── Home.tsx
│   ├── Sacramento.tsx
│   ├── LosAngeles.tsx
│   ├── SanDiego.tsx
│   └── Contact.tsx
├── styles/             # CSS files
│   └── styles.css      # Main stylesheet
├── utils/              # Utility functions
│   └── formValidation.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Design System

### Colors
- **Primary Blue**: #1f4e79 (headers, navigation, buttons)
- **Secondary Blue**: #2c5aa0 (hover states, accents)
- **Gold Highlight**: #ffd700 (highlights, callouts)
- **Background**: #f9f9f9 (forms, sections)

### Typography
- **Font Family**: 'Poppins', sans-serif
- **H1**: 2.5em, centered, #1f4e79
- **H2**: 1.5em, standard weight
- **Body**: 1em, line-height 1.6

### Responsive Breakpoints
- Mobile: max-width: 575.98px
- Small: 576px - 767.98px
- Medium: 768px - 991.98px
- Large: 992px - 1199.98px
- XL: min-width: 1200px

## Features Implemented

### Navigation
- Active link highlighting
- Responsive navigation menu
- Smooth transitions

### Contact Form
- Client-side validation
- Email confirmation matching
- Success message display
- Form reset after submission
- Error handling with user-friendly messages

### Responsive Design
- Mobile-first CSS approach
- Flexible layouts
- Optimized images
- Touch-friendly navigation

### Accessibility
- Semantic HTML elements
- Alt text for images
- Proper heading hierarchy
- Keyboard navigation support
- Screen reader compatibility

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Deployment

The application is ready for deployment to platforms like:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers
- Progressive enhancement
- Graceful degradation for older browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of a virtual internship program and is for educational purposes.