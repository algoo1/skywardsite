# Skyward Travel Website

🌟 **Premium travel website for exploring Egypt's finest destinations** - Founded in 2024

## ✨ Features

### 🎨 Design & User Experience
- **Premium Design**: Elegant, minimal interface with brand colors (#0057B8, #FFFFFF, #FFD700)
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Multi-language Support**: English, Arabic, and Greek with RTL/LTR support
- **Performance Optimized**: Fast loading (<2s), lazy loading, WebP images

### 🏛️ Content Sections
- **Homepage**: Hero section, package grid, build-your-plan preview
- **Packages**: Cairo Heritage Explorer, Nile Luxury Cruise, Alexandria Coastal Escape
- **Build Your Plan**: Hotels, Activities, Cruises, Restaurants
- **About Page**: Company story, values, and mission
- **Contact Page**: WhatsApp integration, phone, email

### 🚀 Technical Features
- **Image Optimization**: WebP format, multiple sizes, srcset implementation
- **Lazy Loading**: Intersection Observer API for performance
- **Performance Monitoring**: Core Web Vitals tracking
- **SEO Optimized**: Meta tags, alt text, semantic HTML
- **External Integrations**: Booking.com links, WhatsApp CTAs

## 🛠️ Setup & Development

### Prerequisites
- Node.js 14+ (for image optimization)
- Python 3+ (for local server)

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd skyward-travel

# Install dependencies (for image optimization)
npm install

# Start development server
npm run dev
# or
python -m http.server 8000

# Open browser
http://localhost:8000
```

### Image Optimization
```bash
# Optimize all images to WebP format with multiple sizes
npm run optimize-images

# Build for production
npm run build
```

## 📁 Project Structure

```
skyward-travel/
├── assets/
│   ├── images/
│   │   ├── packages/          # Package hero images
│   │   ├── hotels/            # Hotel images + booking.txt
│   │   ├── activities/        # Activity images
│   │   ├── cruises/          # Cruise images
│   │   ├── restaurants/      # Restaurant images
│   │   ├── about/            # About page images
│   │   └── contact/          # Contact page images
│   └── logos/                # Brand logos
├── content-multilingual.json # All UI text in EN/AR/GR
├── styles.css               # Main stylesheet
├── script.js                # Core functionality
├── multilingual.js          # Language switching
├── performance.js           # Performance optimization
├── optimize-images.js       # Image optimization script
└── *.html                   # Page templates
```

## 🎯 Brand Guidelines

### Colors
- **Primary Blue**: `#0057B8` - Headers, buttons, links
- **White**: `#FFFFFF` - Backgrounds, text
- **Accent Gold**: `#FFD700` - Hover states only

### Typography
- **Headings**: Poppins/Inter, Bold
- **Body**: Sans-serif, Light, highly readable

### Content Rules
- ❌ No prices displayed
- ❌ No login/registration system
- ❌ No videos
- ❌ No numbers/achievements/timelines
- ✅ Only time reference: "Founded in 2024"
- ✅ Elegant, trust-building content

## 🌐 Multi-language Implementation

### Supported Languages
- **English (EN)**: Default language
- **Arabic (AR)**: RTL layout support
- **Greek (GR)**: European market

### Usage
```javascript
// Add translation attribute to HTML elements
<h1 data-translate="homepage-hero-title">Discover Egypt</h1>

// Content is automatically loaded from content-multilingual.json
// Language switching updates all elements with data-translate attributes
```

## 📊 Performance Optimization

### Image Optimization
- **WebP Format**: 25-35% smaller than JPEG
- **Multiple Sizes**: 400px, 800px, 1200px, 1600px
- **Responsive Images**: `srcset` and `sizes` attributes
- **Lazy Loading**: Images load when entering viewport

### Performance Targets
- **Page Load**: <2 seconds
- **LCP (Largest Contentful Paint)**: <2.5s
- **FID (First Input Delay)**: <100ms
- **Image Optimization**: WebP with JPEG fallback

### Monitoring
```javascript
// Performance metrics are automatically logged in development
// Click the performance badge (localhost only) to view metrics
```

## 🔗 External Integrations

### Booking.com Integration
- Hotel detail pages link to external Booking.com URLs
- URLs stored in `booking.txt` files within hotel folders
- Opens in new tab for seamless user experience

### WhatsApp Integration
- Primary CTA throughout the website
- Direct messaging for bookings and inquiries
- Consistent placement in headers and footers

## 🚀 Deployment

### Hosting Platforms
- **Vercel**: Recommended for static hosting
- **Netlify**: Alternative static hosting
- **GitHub Pages**: Free hosting option

### Pre-deployment Checklist
- [ ] Run image optimization: `npm run build`
- [ ] Test all language versions
- [ ] Verify WhatsApp links
- [ ] Check Booking.com integrations
- [ ] Test responsive design on all devices
- [ ] Validate performance metrics

### SEO Configuration
- Meta tags implemented for all pages
- Alt text for all images
- Semantic HTML structure
- Sitemap.xml included
- Robots.txt configured

## 📱 Browser Support

- **Modern Browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Mobile**: iOS Safari 13+, Chrome Mobile 80+
- **Fallbacks**: JPEG images for browsers without WebP support

## 🤝 Contributing

1. Follow brand guidelines strictly
2. Maintain performance standards
3. Test multi-language functionality
4. Optimize all images before committing
5. Ensure mobile responsiveness

## 📄 License

MIT License - See LICENSE file for details

---

**Skyward Travel** - Premium Egyptian travel experiences since 2024 ✈️

## 📁 Project Structure

```
skyward-travel/
├── index.html              # Homepage
├── package-detail.html     # Package detail template
├── build-your-plan.html    # Build Your Plan page
├── contact.html           # Contact page
├── hotel-detail.html      # Hotel detail template
├── activity-detail.html   # Activity detail template
├── cruise-detail.html     # Cruise detail template
├── restaurant-detail.html # Restaurant detail template
├── styles.css             # Main stylesheet
├── script.js              # Main JavaScript file
├── README.md              # This file
├── logo/                  # Logo assets
│   ├── skyward-logo.png
│   └── skyward-logo-white.png
├── images/                # General images
└── hotels/                # Hotel-specific images
    ├── four-seasons-cairo/
    ├── sofitel-luxor/
    ├── steigenberger-hurghada/
    └── old-cataract-aswan/
```

## 🚀 Quick Start

### Prerequisites
- Modern web browser
- Local web server (optional for development)

### Installation

1. **Clone or download** the project files
2. **Open** `index.html` in your web browser
3. **For development**, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### Development Server

```bash
# Navigate to project directory
cd skyward-travel

# Start local server
python -m http.server 8000

# Open browser
# Visit: http://localhost:8000
```

## 📱 Pages Overview

### Homepage (`index.html`)
- Hero section with call-to-action
- Featured packages grid
- Build Your Plan preview
- About section (includes "Founded in 2024")
- Contact preview
- Multi-language navigation

### Package Detail (`package-detail.html`)
- Dynamic package information
- Image galleries
- Inclusions/exclusions lists
- Activities and hotel options
- WhatsApp booking integration

### Build Your Plan (`build-your-plan.html`)
- Hotels grid with detail links
- Activities showcase
- Cruises selection
- Restaurants directory

### Contact (`contact.html`)
- Contact information
- WhatsApp integration
- Contact form (redirects to WhatsApp)
- Office location details

### Detail Pages
- **Hotels**: Luxury accommodations with facilities
- **Activities**: Tours and experiences with itineraries
- **Cruises**: Nile and sea cruises with amenities
- **Restaurants**: Dining experiences with menus

## 🌐 Multi-language Support

### Supported Languages
- **English (EN)**: Default language
- **Arabic (AR)**: RTL layout support
- **Greek (GR)**: European language option

### Implementation
- Language switcher in header
- `data-translate` attributes for dynamic content
- Automatic RTL/LTR text alignment
- Cultural-appropriate formatting

### Adding New Languages
1. Add language button to header
2. Update `script.js` translations object
3. Add language-specific styles if needed
4. Test RTL/LTR layout compatibility

## ⚡ Performance Optimization

### Image Optimization
- **Lazy Loading**: Images load as needed
- **WebP Format**: Modern image format support
- **Responsive Images**: Multiple sizes for different devices
- **Preloading**: Critical images loaded first

### Code Optimization
- **Minified CSS**: Compressed stylesheets
- **Efficient JavaScript**: Optimized for performance
- **Font Loading**: Optimized Google Fonts loading
- **Caching**: Browser caching headers

### Performance Targets
- **Load Time**: < 2 seconds
- **First Contentful Paint**: < 1.5 seconds
- **Largest Contentful Paint**: < 2.5 seconds
- **Cumulative Layout Shift**: < 0.1

## 🔍 SEO Features

### Meta Tags
- Title tags for each page
- Meta descriptions
- Open Graph tags
- Twitter Card tags
- Canonical URLs

### Structured Data
- JSON-LD markup
- Organization schema
- Local business schema
- Travel-related schemas

### Technical SEO
- Semantic HTML5 structure
- Proper heading hierarchy
- Alt text for all images
- Clean URL structure
- XML sitemap ready

## ♿ Accessibility

### WCAG AA Compliance
- Color contrast ratios
- Keyboard navigation
- Screen reader compatibility
- Focus indicators
- ARIA labels and roles

### Features
- High contrast mode support
- Scalable text (up to 200%)
- Alternative text for images
- Descriptive link text
- Form labels and validation

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1440px

### Features
- Fluid grid system
- Flexible images
- Touch-friendly navigation
- Optimized typography
- Mobile-first approach

## 🎯 Content Guidelines

### Restrictions
- ❌ No pricing information
- ❌ No login/registration functionality
- ❌ No video content
- ❌ No numerical achievements or timelines
- ✅ Only "Founded in 2024" as time reference

### Content Style
- Elegant and persuasive
- Trust-building language
- Premium positioning
- Cultural sensitivity
- Clear call-to-actions

## 🚀 Deployment

### Static Hosting Platforms

#### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Netlify
1. Connect GitHub repository
2. Set build command: (none needed)
3. Set publish directory: `/`
4. Deploy

#### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Select source branch
4. Access via `username.github.io/repository`

### Custom Domain Setup
1. Configure DNS records
2. Add CNAME file (for GitHub Pages)
3. Enable HTTPS
4. Test all functionality

## 🔧 Customization

### Colors
Update CSS custom properties in `styles.css`:
```css
:root {
  --primary-blue: #0057B8;
  --white: #FFFFFF;
  --accent-gold: #FFD700;
}
```

### Typography
Update Google Fonts link and CSS font families:
```css
body {
  font-family: 'Poppins', sans-serif;
}
```

### Content
- Update text in HTML files
- Modify translations in `script.js`
- Replace images in respective folders
- Update contact information

## 📞 WhatsApp Integration

### Setup
1. Replace phone number in all WhatsApp links
2. Customize pre-filled messages
3. Test functionality across devices

### Format
```html
<a href="https://wa.me/PHONENUMBER?text=MESSAGE" target="_blank">
  WhatsApp Button
</a>
```

## 🧪 Testing

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

### Performance Testing
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse audit

### Accessibility Testing
- WAVE Web Accessibility Evaluator
- axe DevTools
- Screen reader testing
- Keyboard navigation testing

## 📈 Analytics Setup

### Google Analytics
Add tracking code before closing `</head>` tag:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### Google Search Console
1. Verify domain ownership
2. Submit sitemap
3. Monitor search performance
4. Fix crawl errors

## 🔒 Security

### HTTPS
- SSL certificate required
- Redirect HTTP to HTTPS
- Secure headers implementation

### Content Security Policy
Add CSP header:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; font-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;">
```

## 🐛 Troubleshooting

### Common Issues

**Images not loading**
- Check file paths
- Verify image formats
- Ensure proper case sensitivity

**Language switching not working**
- Check JavaScript console for errors
- Verify `data-translate` attributes
- Ensure translations object is complete

**Mobile layout issues**
- Test on actual devices
- Check viewport meta tag
- Verify responsive breakpoints

**Performance issues**
- Optimize image sizes
- Enable compression
- Check for render-blocking resources

## 📞 Support

For technical support or questions:
- Email: info@skywardtravel.com
- WhatsApp: +123 456 7890
- Location: Cairo, Egypt

## 📄 License

© 2024 Skyward Travel. All rights reserved.

---

**Built with ❤️ for premium travel experiences**