# CommuConnect AI - Gesture-Based Communication Platform

## Overview

CommuConnect AI is an innovative web application that enables communication through gesture recognition, specifically designed to bridge communication gaps for the deaf and hard-of-hearing community. The platform uses AI-powered gesture recognition to translate hand gestures into text and speech in real-time.

## Features

### Core Functionality
- **Real-time Gesture Recognition**: AI-powered hand gesture detection and translation
- **Bilingual Support**: English and Urdu language support
- **Text-to-Speech**: Convert recognized gestures to spoken words
- **Custom Gesture Training**: Users can train and add their own custom gestures
- **Responsive Design**: Works seamlessly across desktop and mobile devices

### User Interface
- **Modern Dashboard**: Clean, intuitive interface with glass-morphism design
- **Settings Panel**: Customizable gesture sensitivity, language preferences, and themes
- **Accessibility First**: Built with accessibility standards in mind
- **Dark/Light Mode**: Theme switching for user comfort

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn-ui
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Hooks

## Project Structure

```
commu-connect-ai-main/
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── SettingsPanel.tsx
│   │   └── ...
│   ├── pages/
│   ├── styles/
│   └── App.tsx
├── public/
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd commu-connect-ai-main
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

## Configuration

### Settings Options

- **Gesture Sensitivity**: Adjust detection sensitivity (1-10 scale)
- **Language Preference**: Choose between English, Urdu, or Both
- **Appearance**: Light, Dark, or System theme
- **Custom Gestures**: Train and add personalized gestures

## Usage

1. Open the application in your browser
2. Allow camera permissions for gesture recognition
3. Perform hand gestures in front of the camera
4. View real-time translation on screen
5. Customize settings as needed

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Component Architecture

The application follows a modular component structure:
- Reusable UI components
- Separation of concerns
- TypeScript for type safety
- Responsive design patterns

## Accessibility Features

- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Focus management

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is part of an educational initiative.

## Contact & Support

For questions, issues, or suggestions, please open an issue in the repository.

## Roadmap

- [ ] Enhanced gesture library
- [ ] Multi-user support
- [ ] Video call integration
- [ ] Mobile app version
- [ ] Offline mode support
- [ ] Advanced AI model integration

## Acknowledgments

Built with modern web technologies to make communication accessible for everyone.

---

**Made with ❤️ for the deaf and hard-of-hearing community**
