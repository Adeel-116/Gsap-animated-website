# CoolComfort HVAC Landing Page

## Project Overview
A professional, attractive landing page for an HVAC (Heating, Ventilation, and Air Conditioning) company built with React and custom CSS.

## Features

### 1. **Header Component**
- Sticky navigation bar
- Company logo with icon
- Navigation links (Services, About, Contact)
- Call-to-action button for free quotes
- Professional blue color scheme

### 2. **Hero/Banner Section**
- Eye-catching gradient background
- Compelling headline and subtitle
- Two prominent call-to-action buttons:
  - Schedule Service
  - Call Now with phone number
- Professional placeholder image

### 3. **Services Section**
- Grid layout showcasing 6 core services:
  - Air Conditioning
  - Heating Systems
  - Ventilation
  - Maintenance
  - Emergency Service (24/7)
  - Energy Efficiency
- Icon-based design for visual appeal
- Hover effects on service cards

### 4. **About Section**
- Two-column layout with image and text
- Company value proposition
- Key features with checkmarks:
  - Licensed & Insured Technicians
  - Upfront Pricing
  - Same-Day Service
  - 100% Satisfaction Guarantee
  - Flexible Financing Options

### 5. **Contact Section**
- Professional contact form with fields:
  - Name, Email, Phone
  - Service selection dropdown
  - Message textarea
- Contact information sidebar:
  - Phone number
  - Email address
  - Physical address
  - Business hours
- Form validation

### 6. **Footer Component**
- Three-column layout
- Company information
- Quick links
- Contact details
- Copyright notice

## Design Features

### Color Scheme
- Primary Blue: #0066cc
- Secondary Blue: #00a8e8
- Accent Orange: #ff6b35
- Dark Blue: #003d82
- Light backgrounds and professional grays

### Responsive Design
- Mobile-first approach
- Breakpoints for tablets and mobile devices
- Flexible grid layouts
- Collapsible navigation on mobile

### CSS Organization
- Global styles in `index.css` with CSS variables
- Component-specific styles in `App.css`
- Consistent spacing and typography
- Smooth transitions and hover effects

## File Structure

```
vite-project/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Running the Project

1. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:5174/` (or the port shown in terminal)

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Customization Guide

### Change Company Name
- Update in `Header.jsx` (logo-text)
- Update in `Footer.jsx`
- Update in `index.html` (title and meta description)

### Change Colors
- Modify CSS variables in `index.css` (:root section)
- Update color values in `App.css` as needed

### Update Contact Information
- Edit `Contact.jsx` for phone, email, address
- Update `Footer.jsx` with same information

### Add/Remove Services
- Modify the services array in `Services.jsx`
- Add or remove service objects with icon, title, and description

### Change Images
- Replace placeholder URLs in `Hero.jsx` and `About.jsx`
- Use your own images or professional stock photos

## Technologies Used
- **React 19.2.0** - UI library
- **Vite** - Build tool and dev server
- **Custom CSS** - Styling (no external CSS frameworks)
- **CSS Variables** - For consistent theming
- **Flexbox & Grid** - Modern layout techniques

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile devices
- Smooth animations and transitions

## Future Enhancements
- Add testimonials section
- Integrate with backend API for form submissions
- Add image gallery
- Implement blog section
- Add live chat feature
- SEO optimization
- Performance optimization

## Notes
- All placeholder images use placehold.co service
- Form currently shows alerts (can be connected to backend)
- Phone numbers and addresses are examples
- Icons use emoji characters (can be replaced with icon libraries)
