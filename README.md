# NewMe Landing Page

A sophisticated landing page and marketing platform for **Ньюми** (NewMe), an AI-powered content creation platform targeting the Russian market.

## 🚀 Overview

NewMe helps content creators and entrepreneurs generate high-quality content using artificial intelligence. The platform offers tools for creating stories, posts, courses, and monetization strategies for social media and business purposes.

This landing page serves as:
- **Product showcase** and feature presentation
- **Pre-sale campaign management** with waitlists and applications
- **E-commerce platform** for subscription sales
- **Money calculator** for potential earnings
- **Documentation hub** and support center

## 🛠 Tech Stack

### Frontend
- **Next.js 14.2.3** with App Router
- **React 18** with TypeScript
- **Tailwind CSS 3.4.1** for styling
- **Framer Motion** for animations

### Key Features
- **Internationalization** with next-intl (Russian)
- **Form Management** with React Hook Form
- **State Management** with TanStack Query
- **Analytics Integration** (PostHog, Yandex Metrika)
- **Error Monitoring** with Rollbar
- **PDF Viewing** capabilities
- **Carousel Components** with Embla
- **Phone Number Input** with validation

### Development Tools
- **TypeScript 5** for type safety
- **ESLint & Prettier** for code quality
- **Tailwind CSS** for utility-first styling
- **SVGR** for SVG optimization

## 📁 Project Structure

```
app/
├── [locale]/                    # Internationalized routes
│   ├── (presale)/              # Pre-sale campaign phase
│   │   ├── hello/              # Main landing page
│   │   ├── presentation/       # Product presentation
│   │   ├── application/        # User application forms
│   │   └── waitlist/           # Waitlist management
│   ├── (sale)/                 # E-commerce phase
│   │   ├── payment/            # Payment processing
│   │   └── brutal/             # Campaign-specific landing
│   ├── calculator/             # Money calculator tool
│   ├── docs/                   # Documentation viewer
│   └── support/                # Support pages
├── _components/                # Shared components
│   ├── ui/                     # Reusable UI components
│   ├── sections/               # Page sections
│   └── layout/                 # Layout components
├── _utils/                     # Utility functions
├── _hooks/                     # Custom React hooks
├── _providers/                 # Context providers
└── _data/                      # Static data
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ 
- Yarn package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd newme-landing

# Install dependencies
yarn install

# Start development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

```bash
yarn dev        # Start development server
yarn build      # Build for production
yarn start      # Start production server
yarn lint       # Run ESLint with auto-fix
yarn format     # Format code with Prettier
```

## 🌍 Internationalization

The application is built with internationalization support using `next-intl`:

- **Primary Language**: Russian (ru)
- **Secondary Language**: English (en)
- **Message Files**: Located in `messages/` directory
- **Locale Routing**: Automatic locale detection and routing

## 🎨 Styling

The project uses **Tailwind CSS** for styling with:
- Custom color palette for brand consistency
- Responsive design patterns
- Component-based styling approach
- Custom utility classes for common patterns

## 📊 Analytics & Tracking

Integrated analytics solutions:
- **PostHog**: User behavior and conversion tracking
- **Yandex Metrika**: Russian market analytics
- **UTM Parameter Handling**: Campaign tracking
- **Cookie-based User Identification**: User journey tracking

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file with necessary environment variables for:
- Analytics services (PostHog, Yandex Metrika)
- API endpoints
- Payment processing
- Error monitoring (Rollbar)

### Next.js Configuration
The project uses `next.config.mjs` with:
- Standalone output for containerized deployment
- SVG optimization with SVGR
- Internationalization settings
- Custom webpack configurations

## 🚀 Deployment

The application is optimized for deployment with:
- **Standalone output** for Docker containers
- **Static asset optimization**
- **Automatic image optimization**
- **Bundle analysis** for performance monitoring

### Build for Production

```bash
yarn build
yarn start
```

## 🏗 Architecture Decisions

### App Router
Utilizes Next.js 14 App Router for:
- File-based routing with layouts
- Server and client components
- Streaming and suspense support
- Improved performance and SEO

### Component Architecture
- **Atomic Design Principles**: UI components, sections, layouts
- **Reusable Components**: Consistent design system
- **Type Safety**: Full TypeScript integration
- **Performance Optimization**: Code splitting and lazy loading

### State Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state and validation
- **React Context**: Global application state
- **Cookies**: User preferences and tracking

## 🤝 Contributing

1. Follow the existing code style and conventions
2. Use TypeScript for all new code
3. Follow Tailwind CSS utility-first approach
4. Ensure responsive design for all components
5. Add proper error handling and loading states
6. Test functionality across different browsers

### Code Quality
- **ESLint**: Automated code linting
- **Prettier**: Code formatting
- **TypeScript**: Type checking
- **Component Documentation**: Clear prop interfaces

## 📄 License

This project is proprietary and confidential.

---

Built with ❤️ for the NewMe platform