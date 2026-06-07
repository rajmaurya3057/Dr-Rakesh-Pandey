# Dr. Rakesh S. Pandey — Official Website

A modern, mobile-responsive single-page website for **Dr. Rakesh S. Pandey**, a trusted family physician and general practitioner based in Bhandup West, Mumbai.

The site helps patients learn about the clinic, view services, read Google reviews, find directions, and book appointments via phone or WhatsApp.

---

## Live Preview

Open `index.html` in any modern web browser, or serve the project locally:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000`.

---

## Features

- **Hero section** with call-to-action buttons and trust highlights
- **About the doctor** with qualifications and credentials (B.A.M.S., Mumbai)
- **Healthcare services** — 6 service cards with quick booking links
- **Why choose us** — key differentiators for the practice
- **Google Reviews wall** — patient testimonials with ratings and reviewer names
- **Clinic timings** — morning and evening consultation hours
- **Location & map** — embedded Google Maps with directions link
- **Appointment form** — submits requests via WhatsApp with pre-filled message
- **Mobile sticky CTA bar** — Call, WhatsApp, and Appointment shortcuts
- **Floating WhatsApp button** for quick contact
- **SEO meta tags** and Open Graph properties
- **Scroll animations** and active navigation highlighting
- **Fully responsive** layout for desktop, tablet, and mobile

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Markup      | HTML5                               |
| Styling     | CSS3 (custom properties, Flexbox, Grid) |
| Scripting   | Vanilla JavaScript (ES6+)           |
| Fonts       | [Google Fonts](https://fonts.google.com/) — Poppins & Inter |
| Icons       | [Phosphor Icons](https://phosphoricons.com/) (CDN) |
| Maps        | Google Maps Embed API               |
| Appointments| WhatsApp deep-link integration      |

No build tools, frameworks, or package managers are required.

---

## Project Structure

```
Dr Rakesh Pandey/
├── index.html          # Main single-page website
├── styles.css          # All styles and responsive breakpoints
├── script.js           # Interactive functionality
├── assets/
│   ├── logo.png        # Clinic / doctor logo
│   └── doctor-hero.png # Hero section doctor image
└── README.md           # Project documentation
```

---

## Page Sections

| Section        | ID              | Description                              |
|----------------|-----------------|------------------------------------------|
| Navigation     | —               | Sticky navbar with mobile menu           |
| Hero           | `#home`         | Main headline and booking CTAs           |
| Quick Contact  | `#quick-contact`| Location, phone, and appointment bar     |
| About          | `#about`        | Doctor profile and credentials           |
| Services       | `#services`     | Healthcare services offered              |
| Why Us         | `#why-us`       | Reasons patients trust the clinic        |
| Testimonials   | `#testimonials` | Google patient reviews                   |
| Timings        | `#timings`      | Morning & evening clinic hours           |
| Location       | `#contact`      | Address, map, and contact details        |
| Appointment    | `#appointment`  | Booking form and WhatsApp integration    |
| Footer         | `#footer`       | Links, contact info, and copyright       |

---

## Clinic Information

| Detail              | Value                                                                 |
|---------------------|-----------------------------------------------------------------------|
| **Doctor**          | Dr. Rakesh S. Pandey                                                  |
| **Specialization**  | Family Physician & General Practitioner                                 |
| **Qualification**   | B.A.M.S. (Mumbai)                                                     |
| **Phone**           | [+91 98922 78871](tel:+919892278871)                                  |
| **WhatsApp**        | [+91 98922 78871](https://wa.me/919892278871)                         |
| **Address**         | Shop No. 3, Gupta Niwas, Jamil Nagar Road, Ramnihor Society Chawl, Samarth Nagar, Bhandup West, Mumbai, Maharashtra 400078 |
| **Morning Hours**   | 10:00 AM – 1:30 PM (Mon–Sat)                                          |
| **Evening Hours**   | 6:30 PM – 10:30 PM (Mon–Sat)                                          |
| **Google Maps**     | [Get Directions](https://maps.app.goo.gl/oLrhTMiUDRg4BbXq7)           |

---

## Customization Guide

### Update contact details

Search for `9892278871` and `98922 78871` across `index.html` and `script.js` to update the phone number and WhatsApp links.

### Add or edit reviews

Edit the review cards inside the `#testimonials` section in `index.html`. Update the review count in `.reviews-count` to match the total number of cards.

### Change clinic timings

Update the timings in three places for consistency:

1. `#timings` section in `index.html`
2. Appointment time `<select>` options in the form
3. Footer contact hours

### Replace images

Place updated files in the `assets/` folder:

- `logo.png` — used in navbar and footer
- `doctor-hero.png` — used in the hero section

### Update SEO

Edit the `<title>`, `<meta name="description">`, and Open Graph tags in the `<head>` of `index.html`. Set the `rel="canonical"` href to your live domain when deployed.

### Modify colors and fonts

CSS custom properties are defined at the top of `styles.css` under `:root`:

```css
--primary: #0F4C81;
--secondary: #2FA8A8;
--accent: #42B883;
```

---

## Deployment

This is a static site and can be deployed to any static hosting provider:

- **GitHub Pages** — push the repo and enable Pages
- **Netlify** — drag and drop the folder or connect the repo
- **Vercel** — import the project as a static site
- **Shared hosting** — upload all files via FTP/cPanel

No server-side configuration is needed. Ensure `assets/` images are uploaded alongside the HTML, CSS, and JS files.

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

---

## License

© 2026 Dr. Rakesh S. Pandey. All Rights Reserved.

This website and its contents are proprietary. Unauthorized reproduction or distribution is prohibited.
