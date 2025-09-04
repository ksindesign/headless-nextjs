# 🏠 Goodwell Estate - Headless WordPress + Next.js Property Platform

A modern, performant real estate website built with **Next.js 13**, **GraphQL**, and **WordPress as a headless CMS**. This project demonstrates advanced front-end architecture, component-driven development, and modern web development best practices.

![Next.js](https://img.shields.io/badge/Next.js-13.2.4-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.1.6-38B2AC?style=for-the-badge&logo=tailwind-css)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)

## ✨ Key Features

- **🚀 Next.js 13** with App Router and Static Site Generation (SSG)
- **🎨 Component-Driven Architecture** with reusable, modular components
- **🔍 Dynamic Property Search** with real-time filtering capabilities
- **📱 Responsive Design** built with Tailwind CSS
- **⚡ GraphQL Integration** for efficient data fetching from WordPress
- **🖼️ Optimized Images** with Next.js Image component
- **🎯 SEO Optimized** with proper meta tags and structured data
- **♿ Accessibility First** design principles

## 🏗️ Architecture Overview

This project implements a **headless CMS architecture** where WordPress serves as a content management backend, while Next.js handles the front-end presentation layer. The architecture provides:

- **Separation of Concerns**: Content management separate from presentation
- **Performance**: Static generation and optimized asset delivery
- **Scalability**: Modular component system for easy maintenance
- **Developer Experience**: Modern tooling and development workflow

## 🛠️ Tech Stack

### Frontend

- **Next.js** - React framework with SSR/SSG capabilities
- **React** - Latest React with concurrent features
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS & Autoprefixer** - CSS processing and vendor prefixing

### Data & API

- **GraphQL** - Query language for APIs
- **Apollo Client 3.6.8** - GraphQL client for React
- **WordPress Headless** - Content management backend

### Development Tools

- **ESLint** - Code quality and consistency
- **PostCSS** - CSS transformation and optimization
- **FontAwesome** - Icon library integration

## 🎯 Core Components

### Block Renderer System

The project features a sophisticated **block-based rendering system** that dynamically renders content blocks from WordPress:

```javascript
// Dynamic block rendering based on WordPress block types
case "core/heading": return <Heading level={block.attributes.level} />
case "core/paragraph": return <Paragraph content={block.attributes.content} />
case "core/columns": return <Columns><BlockRenderer blocks={block.innerBlocks} /></Columns>
```

### Property Search & Results

- **Real-time property search** with dynamic filtering
- **Responsive property cards** with optimized images
- **Advanced search API** endpoints

### Responsive Layout Components

- **Flexible column system** with mobile-first responsive design
- **Cover sections** with dynamic background images
- **Call-to-action buttons** with customizable alignment and styling

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- WordPress installation (for content management)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd headless-nextjs

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Configure your WordPress GraphQL endpoint

# Run development server
npm run dev
```

### Environment Variables

```env
WP_IMAGES_URL=your-wordpress-images-domain.com
NEXT_PUBLIC_GRAPHQL_ENDPOINT=your-graphql-endpoint
```

## 📁 Project Structure

```
headless-nextjs/
├── components/              # Reusable React components
│   ├── BlockRenderer/       # Dynamic content rendering
│   ├── PropertySearch/      # Property search functionality
│   ├── ButtonLink/          # Reusable button-styled component
│   ├── CallToActionButton/  # CTA button
│   ├── Paragraph/           # Paragraph components
│   ├── Heading/             # Heading components
│   ├── Cover/               # Cover components
│   ├── Results/             # Property display components
│   ├── Columns/             # Columns components
│   ├── Column/              # Column components
│   ├── Page/                # To display the content of each page
│   └── MainMenu/            # Navbar components
├── pages/                   # Next.js pages and API routes
│   ├── api/                 # API endpoints
│   └── [...slug].js         # Dynamic routing
├── utils/                   # Utility functions and helpers
├── styles/                  # Global styles and Tailwind config
└── theme.js                 # Design system configuration
```

## 🔧 Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎨 Design System

The project implements a **consistent design system** with:

- **Typography scale** with responsive heading levels
- **Color palette** with semantic color variables
- **Spacing system** using Tailwind's spacing scale
- **Component variants** for different use cases

## 📱 Responsive Design

Built with **mobile-first responsive design** principles:

- Flexible grid system that adapts to all screen sizes
- Optimized images for different device densities
- Touch-friendly interactive elements
- Performance optimizations for mobile devices

## 🚀 Performance Features

- **Static Site Generation** for optimal loading speeds
- **Image optimization** with Next.js Image component
- **Code splitting** and lazy loading
- **GraphQL queries** for efficient data fetching
- **CSS optimization** with Tailwind's purge functionality

## 🔍 SEO & Accessibility

- **Semantic HTML** structure for better accessibility
- **Meta tags** and structured data for SEO
- **Alt text** for all images
- **Keyboard navigation** support
- **Screen reader** compatibility

## 🤝 Contributing

This project demonstrates modern front-end development practices including:

- **Component composition** and reusability
- **Type-safe development** with proper prop validation
- **Clean code architecture** following React best practices
- **Performance optimization** techniques
- **Accessibility standards** compliance

## 📚 Learning Outcomes

This project showcases proficiency in:

- **Modern React patterns** and hooks
- **Next.js 13** features and optimizations
- **GraphQL** integration and data management
- **Component-driven development** architecture
- **Responsive design** implementation
- **Performance optimization** strategies
- **Headless CMS** architecture patterns

## 📄 License

This project is part of a portfolio demonstrating front-end development skills and modern web architecture patterns.

---

**Built with ❤️ using Next.js, React, and modern web technologies**

_Perfect for showcasing advanced front-end development skills, modern architecture patterns, and real-world project experience._
