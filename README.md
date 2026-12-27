# Discover Kosova — Web Travel & Tourism Platform

Discover Kosova is a responsive travel and tourism website that helps visitors explore destinations, landmarks, culture, tours, and practical travel information in Kosovo. The project includes a multi-page HTML/CSS/JavaScript website and a separate React implementation that recreates one page.

## Features

- **Home page:** Introduces the platform and provides quick navigation to destinations and trip planning.
- **Featured destination filters:** Filters highlighted destinations by category.
- **Cultural and seasonal spotlight:** Interactive accordion content for cuisine, seasons, and heritage.
- **Destinations and attractions:** Browse destination cards and quick-facts data, with filtering by region and category and a search field.
- **Interactive Kosovo map:** Select regions directly on the map or through the region controls.
- **Trip planner:** Create a named trip, choose arrival and departure dates, add predefined or custom stops, organize stops by day, switch itinerary views, print the plan, and clear or reset it.
- **Local trip storage:** Trip planner data is stored in the browser with `localStorage`.
- **Tours and practical information:** Review guided tour schedules, tour details, events, FAQs, and visitor guidance.
- **Contact form:** Topic-specific fields and client-side validation for inquiries and feedback.
- **Responsive layouts:** Page-specific layouts and navigation adapt to desktop, tablet, and mobile screen sizes.

> The contact form currently performs client-side validation only and does not send submissions to a backend or email service.

## Project Structure

```text
.
├── index.html              # Home page
├── destinations.html       # Destinations, map, search, filters, and quick facts
├── tripplanner.html        # Trip planning interface
├── toursinfo.html          # Tours, events, FAQs, and practical information
├── contact.html            # Contact and inquiry form
├── assets/                 # Images and SVG assets
├── scripts/                # Page JavaScript
│   ├── index.js
│   ├── destinations.js
│   ├── tripplanner.js
│   ├── toursinfo.js
│   └── contact.js
├── styles/                 # Global and page-specific CSS
└── ReactJS_duplicate/      # Separate React/Vite recreation
```

## Technologies

### Static website

- HTML5
- CSS3
- JavaScript
- jQuery
- Google Fonts

### React implementation

- React
- Vite
- JavaScript
- CSS

## Using the Static Website

No build step or package installation is required for the main static website.

### Option 1: Open directly

1. Download or clone the repository.
2. Open `index.html` in a web browser.
3. Use the navigation bar to open the other pages.

For the most consistent behavior, especially for browser security rules and relative assets, run the site through a local server.

### Option 2: Run a local server

From the repository root, run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

If Python is unavailable, use a local server extension or another static-server tool and serve the repository root.

## Using the React Version

The React implementation is contained in `ReactJS_duplicate/`.

### Requirements

- Node.js
- npm

### Installation and development

From the repository root:

```bash
cd ReactJS_duplicate
npm install
npm run dev
```

Open the URL displayed by Vite (normally `http://localhost:5173/`).

### Available React scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

The React version is a separate recreation and is not the source for the static HTML pages. If it is used independently, its internal navigation should be served together with the required destination routes or static files.

## How to Use the Main Pages

### Destinations

1. Open **Destinations**.
2. Search by name or description.
3. Choose a category and/or region.
4. Select a region on the map or from the region menu.
5. Review the matching destination cards and quick-facts table.

### Trip Planner

1. Open **Trip Planner**.
2. Enter a trip name.
3. Select an arrival date and departure date.
4. Choose a day and add a predefined place or a custom stop.
5. Optionally add a time and note.
6. Switch between day and stop views, print the plan, or clear it.

Trip dates and stops are saved in the browser for the local Trip Planner page. Clearing browser site data or using a private/cleared browser profile may remove the saved plan.

### Tours Information

- Browse available guided tours and practical details.
- Expand FAQ and additional-tour sections.
- Select a tour to display selection feedback.

### Contact

1. Enter your name and email.
2. Select an inquiry topic.
3. Complete any topic-specific fields that apply.
4. Enter a message of at least 10 characters.
5. Submit to check whether the form passes client-side validation.

The current page is front-end-only; connect it to a server endpoint or form service before relying on it to receive real submissions.

## Development Notes

- Page-specific scripts are in `scripts/`.
- Page-specific styles are in `styles/`, while shared navigation and base rules are in `styles/global.css`.
- Images and SVG files used by the static site are located in `assets/images/`.
- Keep relative asset paths consistent when moving or renaming pages.
- Test pages through a local HTTP server rather than relying only on direct `file://` opening.

## Browser Support

Use a current version of Chrome, Edge, Firefox, or Safari. An internet connection may be required for externally hosted jQuery and Google Fonts.
