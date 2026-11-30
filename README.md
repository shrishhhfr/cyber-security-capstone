# Student Portfolio Website

A responsive portfolio for Shristi Patwal, a BCA Cybersecurity student. The page introduces the student, summarizes skills, showcases sample projects, and provides a contact form layout.

## Project files

Keep the HTML, CSS, and JavaScript files in the same folder:

- `index 3.html` — page structure and content
- `style.css` — colors, typography, responsive layouts, cards, and animations
- `script.js` — referenced by the page for the mobile navigation, form feedback, and current year

## Before opening

The HTML currently links to `style 3.css`, while the provided stylesheet is named `style.css`. Either rename the CSS file to `style 3.css`, or change this line in `index 3.html` to:

```html
<link rel="stylesheet" href="style.css" />
```

The HTML also loads `script.js`. Keep it in the same folder to enable the mobile menu toggle, contact form demo feedback, and current footer year. The form script only displays a message in the browser; it does not send or store form submissions.

## View the website

After fixing the stylesheet filename, open `index 3.html` in a modern browser. An internet connection is needed to load the Poppins font from Google Fonts; the page otherwise uses a sans-serif fallback.

Resize the browser to check the responsive layout: the CSS adjusts at **900px** and **640px**. At smaller widths, the navigation is designed to use a menu button and the skill/project cards stack into one column.

## Features

- Flexbox navigation, hero, action buttons, and footer
- CSS Grid skill and project cards
- Tablet and mobile media queries
- Hover transitions and keyframe animations
- Reduced-motion support
- Accessible section labels, form labels, and status region

## Content to personalize

The project cards are examples. Replace them with completed projects and update the profile text, skill levels, and contact form details as needed. The contact form needs a backend or form service to deliver messages.

