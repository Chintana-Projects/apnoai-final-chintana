# Avyan Bakehouse 🍞
### Good Things Take Time — A Premium Artisan Bakery Website

Avyan Bakehouse is a premium artisan bakery website concept designed with a warm, elegant visual identity inspired by handcrafted bread, fresh pastries, and the experience of a neighbourhood bakery.

The website combines an editorial-style design with interactive product experiences, bakery-themed animations, menu exploration, and customer inquiry features.

Built using **HTML, CSS, and Vanilla JavaScript**, this project focuses on delivering a polished, responsive, and interactive frontend experience without requiring a backend or database.

---

## 🌐 Live Website

**[Visit Avyan Bakehouse — https://apnoai-final-chintana.vercel.app/](https://apnoai-final-chintana.vercel.app/)**

---

## ✨ Features

### 1. Premium Bakery Interface
- Warm cream, ivory, terracotta, and espresso-inspired colour palette.
- Elegant typography and editorial-style layouts.
- Responsive navigation and mobile-friendly design.
- Dedicated sections for the bakery story, menu, gallery, reviews, and contact information.
- Light and dark theme toggle with browser-based theme preference.

### 2. Interactive Bakery Menu
- Explore six signature bakery products.
- Filter products by category.
- Search menu items by name or description.
- Interactive product cards with visual previews.
- Product information displayed in an interactive lightbox.

### 3. Bakery Video Experiences
- Short preparation videos for selected bakery products.
- Hover-based video previews on desktop.
- Viewport-based video playback behaviour for mobile devices.
- Switch between product photographs and preparation videos in the product lightbox.

### 4. Build Your Own Bakery Box
- Select bakery products for a custom box.
- Increase or decrease individual product quantities.
- Automatically calculate the selected item count and total price.
- Interactive front-end bakery box experience.

### 5. Perfect Pairing Finder
Discover bakery and beverage combinations based on different moods and occasions, including morning, afternoon, sweet treats, and sharing.

### 6. Seasonal Collections
Explore different bakery collections through interactive tabs:
- Daily favourites
- Seasonal selections
- Weekend specials

### 7. Digital Gift Card Preview
- Personalize the recipient's name.
- Select a gift card amount.
- Switch between visual gift card themes.
- Preview the customized gift card instantly.

### 8. Interactive Gallery
- Explore bakery photographs and videos.
- Open gallery items in a lightbox.
- View selected bakery preparation videos.

### 9. Customer Reviews
A dedicated section presenting customer testimonials in the bakery's visual style.

### 10. Contact & Inquiry
- Contact information and clickable phone links.
- WhatsApp contact button.
- Inquiry form with input validation.
- Automatically prepare a WhatsApp message containing the visitor's inquiry.

The inquiry form opens WhatsApp with a pre-filled message; it does not use a backend form-submission service.

### 11. Smooth Visual Effects
- Scroll-reveal animations.
- Interactive hover transitions.
- Responsive menu navigation.
- Smooth scrolling between website sections.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling, layouts, responsive design, and animations |
| JavaScript | Interactive components and frontend functionality |
| MP4 Video Assets | Bakery product and preparation previews |
| Unsplash | External bakery photography |
| LocalStorage | Remembering the selected website theme |
| Intersection Observer API | Scroll reveals and mobile video behaviour |
| Git & GitHub | Version control and source code hosting |
| Vercel | Website deployment and hosting |

---

## 🎨 Design Philosophy

The website follows a warm, premium artisan bakery aesthetic.

- **Terracotta:** Adds warmth and highlights the bakery's handcrafted identity.
- **Cream and Ivory:** Creates a clean, welcoming visual experience.
- **Espresso Brown:** Adds depth, contrast, and an elegant premium feel.

The design aims to make visitors feel as though they are exploring a thoughtfully curated artisan bakery rather than a generic online store.

---

## 🏗️ Application Architecture

Avyan Bakehouse follows a frontend-only architecture. All interactive features are handled within the browser using JavaScript.

```mermaid
flowchart TD
    A["Visitor"] --> B["Avyan Bakehouse Website"]
    B --> C["HTML Structure"]
    B --> D["CSS Styling"]
    B --> E["JavaScript Interactions"]
    E --> F["Interactive Menu"]
    E --> G["Bakery Box Builder"]
    E --> H["Pairing Finder"]
    E --> I["Gift Card Preview"]
    E --> J["Gallery and Lightbox"]
    E --> K["WhatsApp Inquiry"]
    B --> L["Local Video and Image Assets"]
```

### Visitor Interaction Flow

```mermaid
flowchart TD
    A["Open Website"] --> B["Explore Bakery Story"]
    B --> C["Browse Signature Menu"]
    C --> D["Search or Filter Products"]
    D --> E["View Product Details"]
    E --> F["Watch Preparation Video"]
    F --> G["Explore Bakery Experiences"]
    G --> H["Build a Bakery Box"]
    G --> I["Explore Seasonal Collections"]
    G --> J["Customize Gift Card"]
    H --> K["Contact the Bakery"]
    I --> K
    J --> K
    K --> L["Continue Inquiry Through WhatsApp"]
```

---

## 📁 Project Structure

```text
avyan-bakehouse-concept/
│
├── index.html
│
├── style.css
│
├── script.js
│
└── assets/
    └── videos/
        ├── brownie-cut.mp4
        ├── country-loaf-cut.mp4
        ├── croissant-pull.mp4
        ├── gallery-crusty-baguettes.mp4
        ├── gallery-dark-cocoa.mp4
        ├── gallery-morning-pairing.mp4
        ├── gallery-seasonal-tarts.mp4
        ├── morning-pastry-break.mp4
        ├── sourdough-cut.mp4
        └── sweet-treat-cut.mp4
```


---

## 🌐 Deployment

The project is hosted on **Vercel** and connected to its GitHub repository.

### Deployment Configuration

| Setting | Value |
|---|---|
| Hosting Platform | Vercel |
| Framework Preset | Other |
| Production Branch | main |
| Build Command | Not required |
| Output Directory | Default project root |
| Project Type | Static frontend website |

### Deployment Workflow

```mermaid
flowchart TD
    A["Update Website Files"] --> B["Git Add and Commit"]
    B --> C["Push to GitHub"]
    C --> D["GitHub Main Branch"]
    D --> E["Vercel Automatic Deployment"]
    E --> F["Production Website"]
```

To publish future updates:

```bash
git add .
git commit -m "Update Avyan Bakehouse website"
git push origin main
```

---

## 🔧 Customization Before Real Business Use

This project is a frontend concept website. Before using it for an actual bakery, verify and customize:

- Product names, descriptions, and prices.
- Bakery address and business contact details.
- WhatsApp phone number in `script.js`.
- Phone number links in `index.html`.
- Images, branding, and product availability.

The bakery box builder and gift card are interactive demonstrations. The project does not currently include online payments, order management, a database, or backend processing.

---

## 🎯 Project Objectives

- Build a visually appealing artisan bakery website.
- Demonstrate frontend web development skills.
- Create interactive product and menu experiences.
- Explore JavaScript-based user interactions.
- Develop a responsive website suitable for desktop and mobile visitors.
- Create a distinctive bakery brand experience through design and motion.

---

## 👩‍💻 Developer

**Chintana B**

AIML Engineering Student

GitHub: [Chintana-Projects](https://github.com/Chintana-Projects)

---


### GitHub Repository

[https://github.com/Chintana-Projects/apnoai-final-chintana](https://github.com/Chintana-Projects/apnoai-final-chintana)
