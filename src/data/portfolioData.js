export const navItems = ['Work', 'Services', 'Skills', 'About', 'Contact'];

export const projects = [
  { 
    title: 'BLAC Awards', 
    category: 'WordPress Website', 
    description: 'The Bright Lights Awards Ceremony official website - a stunning WordPress site featuring event information, nominations, galleries, and sponsor showcases with Revolution Slider integration.', 
    gradient: 'linear-gradient(135deg, #FE7F2D 0%, #233D4D 100%)', 
    tags: ['WordPress', 'Elementor', 'PHP', 'Custom Theme'],
    liveUrl: 'https://blac.org.uk'
  },
  { 
    title: 'New Grade Construction', 
    category: 'WordPress Website', 
    description: 'Corporate website for a UK-based construction and civil engineering company, featuring service pages, project portfolios, career section, and contact forms.', 
    gradient: 'linear-gradient(135deg, #215E61 0%, #FE7F2D 100%)', 
    tags: ['WordPress', 'Elementor', 'PHP', 'SEO'],
    liveUrl: 'https://newgradeltd.com'
  },
  { 
    title: 'ShopHub E-Commerce', 
    category: 'Full Stack App', 
    description: 'A complete e-commerce platform built with Laravel backend and React frontend. Features include product management, cart system, payment integration, order tracking, and admin dashboard.', 
    gradient: 'linear-gradient(135deg, #233D4D 0%, #215E61 100%)', 
    tags: ['Laravel', 'React', 'MySQL', 'Stripe'],
    github: 'https://github.com/teebabs521'
  },
  { 
    title: 'Weather App', 
    category: 'React App', 
    description: 'Location-based weather application built with React, featuring real-time weather data, forecasts, and beautiful UI using OpenWeather API.', 
    gradient: 'linear-gradient(135deg, #FE7F2D 0%, #215E61 100%)', 
    tags: ['React', 'OpenWeather API', 'Geolocation', 'CSS3'],
    github: 'https://github.com/teebabs521/weather-app'
  },
  { 
    title: 'MovieApp', 
    category: 'Web Application', 
    description: 'A dynamic movie discovery app with search functionality, movie details, ratings, and a sleek user interface powered by external movie APIs.', 
    gradient: 'linear-gradient(135deg, #215E61 0%, #233D4D 100%)', 
    tags: ['JavaScript', 'REST API', 'CSS3', 'HTML5'],
    github: 'https://github.com/teebabs521/MovieApp'
  },
  { 
    title: 'Rakia', 
    category: 'Web Project', 
    description: 'A modern fashion/tailoring web application showcasing unique tailoring elements, interactive features and responsive design principles.', 
    gradient: 'linear-gradient(135deg, #233D4D 0%, #FE7F2D 100%)', 
    tags: ['JavaScript', 'HTML5', 'CSS3', 'PHP'],
    github: 'https://github.com/teebabs521/Rakia'
  },
];

export const skillCategories = [
  { 
    title: 'Frontend Development', 
    skills: [
      { name: 'React / Next.js', level: 100, description: 'Component architecture, hooks, SSR/SSG, state management' },
      { name: 'JavaScript / TypeScript', level: 100, description: 'ES6+, DOM manipulation, async programming' },
      { name: 'HTML5 / CSS3', level: 100, description: 'Semantic markup, Flexbox, Grid, animations' },
      { name: 'Tailwind CSS', level: 100, description: 'Utility-first styling, custom configurations' },
      { name: 'Vue.js', level: 100, description: 'Composition API, Vuex, Vue Router' },
    ]
  },
  { 
    title: 'Backend Development', 
    skills: [
      { name: 'Laravel / PHP', level: 100, description: 'MVC architecture, Eloquent ORM, REST APIs, authentication' },
      { name: 'Node.js / Express', level: 100, description: 'Server-side JavaScript, middleware, API development' },
      { name: 'MySQL / PostgreSQL', level: 100, description: 'Database design, queries, optimization, migrations' },
      { name: 'WordPress Development', level: 100, description: 'Custom themes, plugins, Elementor, WooCommerce' },
      { name: 'REST APIs', level: 100, description: 'API design, integration, authentication, documentation' },
    ]
  },
  { 
    title: 'Tools & DevOps', 
    skills: [
      { name: 'Git / GitHub', level: 100, description: 'Version control, branching strategies, collaboration' },
      { name: 'Docker', level: 80, description: 'Containerization, Docker Compose, deployment' },
      { name: 'Linux / Server Admin', level: 100, description: 'Ubuntu, cPanel, SSH, server configuration' },
      { name: 'CI/CD', level: 100, description: 'GitHub Actions, automated testing, deployment pipelines' },
      { name: 'Cloud Services', level: 100, description: 'AWS, Vercel, Netlify, DigitalOcean' },
    ]
  },
];

export const services = [
  { 
    number: '01', 
    title: 'Full Stack Web Development', 
    description: 'End-to-end web application development with React frontend and Laravel/Node.js backend. Scalable, secure, and optimized for performance.', 
    features: ['React/Next.js', 'Laravel/Node.js', 'Database Design', 'API Development'] 
  },
  { 
    number: '02', 
    title: 'WordPress Development', 
    description: 'Custom WordPress websites with stunning designs, powerful functionality, and seamless content management for businesses of all sizes.', 
    features: ['Custom Themes', 'Elementor Pro', 'WooCommerce', 'Plugin Development'] 
  },
  { 
    number: '03', 
    title: 'E-Commerce Solutions', 
    description: 'Complete online store development with WooCommerce or custom Laravel solutions. Payment integration, inventory, and order management.', 
    features: ['WooCommerce', 'Laravel E-commerce', 'Payment Gateways', 'Inventory System'] 
  },
  { 
    number: '04', 
    title: 'API Development', 
    description: 'RESTful API design and development for web and mobile applications. Secure, documented, and scalable backend services.', 
    features: ['REST APIs', 'Authentication', 'Documentation', 'Third-party Integration'] 
  },
  { 
    number: '05', 
    title: 'Website Maintenance', 
    description: 'Ongoing website support including updates, security patches, backups, performance optimization, and content updates.', 
    features: ['Security Updates', 'Backups', 'Speed Optimization', 'Bug Fixes'] 
  },
  { 
    number: '06', 
    title: 'SEO & Performance', 
    description: 'Search engine optimization and website performance tuning to improve rankings, speed, and user engagement.', 
    features: ['On-Page SEO', 'Core Web Vitals', 'Speed Optimization', 'Analytics'] 
  },
];

export const testimonials = [
  { 
    quote: 'Tunde delivered a complex fintech platform that exceeded our expectations. His full-stack expertise and attention to security details were impressive.', 
    name: 'Michael Chen', 
    role: 'CTO, BLAC Inc.' 
  },
  { 
    quote: 'Working with Tunde transformed our startup. He built our entire tech stack from scratch and it scales beautifully as we grow.', 
    name: 'Taiwo Williams', 
    role: 'Co Founder, NGCL' 
  },
  { 
    quote: 'The API architecture Tunde designed handles millions of requests daily without breaking a sweat. Truly exceptional backend engineering.', 
    name: 'David Okonkwo', 
    role: 'Co Founder, Supermart' 
  },
];

export const techStack = {
  frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  backend: ['Laravel', 'PHP', 'Node.js', 'Express', 'REST APIs', 'MySQL', 'PostgreSQL'],
  wordpress: ['WordPress', 'Elementor', 'WooCommerce', 'Custom Themes', 'ACF', 'Yoast SEO'],
  tools: ['Git', 'GitHub', 'Docker', 'VS Code', 'Figma', 'Vercel', 'AWS'],
};

export const stats = [
  { value: '20+', label: 'Projects Delivered' },
  { value: '7+', label: 'Years Experience' },
  { value: '25+', label: 'Happy Clients' },
  { value: '99%', label: 'Uptime Record' },
];
