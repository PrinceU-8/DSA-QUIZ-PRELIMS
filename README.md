Hi sir aux aux aux


# Airo Hotel Manila — Frontend Website Rehaul

A responsive Single Page Application (SPA) redesign for Airo Hotel Manila, built using React (JavaScript), React Router, and Bootswatch (Lux) with Bootstrap CSS classes. The project uses standard HTML elements and Bootstrap styling without external UI component libraries.

---

## Business & Startup Background

Airo Hotel Manila is a boutique hotel located at 427 Antonio Flores corner L. Guerrero St., Ermita, Manila, situated in the historic and commercial heart of Manila.

### Strategic Location

The hotel is within walking distance of several popular destinations:

- U.S. Embassy (Roxas Boulevard)
- Manila Bay Dolomite Beach
- Rizal Park (Luneta)
- Intramuros
- Robinsons Place Manila

### Medical & Corporate Hub Access

The hotel is minutes away from major medical institutions, including:

- Philippine General Hospital (PGH)
- Manila Doctors Hospital (MaDocs)
- Manila Medical Center (ManilaMed)

It also serves as a primary partner hotel for maritime companies and seafarers across Ermita and Malate.

### Accommodations & Sister Property Dining

Airo Hotel Manila offers five air-conditioned room categories:

- Standard Single
- Standard Double
- Deluxe Double
- Deluxe Twin
- Economy Double

Guests can also enjoy Pinoy Breakfast by Estoria Restaurant and Events Place (Estoria Manila), located at its sister property, Anex Hotel.

### Direct Reservations

- Phone / Freephone: `09452596433`
- Email: `reservations.airohospitality@gmail.com`
- Promo Code: `ILOVEAIRO` (2-for-1 Promo and 50% Off)

---

## Why the Existing Website Needed Improvement

The original website, [airohotelmanila.com](https://airohotelmanila.com), needed several improvements to provide a better user experience.

1. **Oversized Navigation Bar with Hidden Brand Logo** – The original navigation header occupies excessive vertical space and does not clearly display the Airo Hospitality brand mark.

2. **Low-Resolution Landing Images** – The existing hero images stretch across desktop screens at low resolution, appearing pixelated and reducing the property's visual appeal.

3. **Broken Formatting and Unstructured Information** – Guest reviews displayed raw `<br />` tags as plain text, website links appeared URL-encoded (`https%3A%2F%2F...`), and important details such as room specifications, facilities, staff profiles, and nearby landmarks lacked proper organization.

4. **Non-Functional Buttons and Missing Fallback Routing** – Interactive elements, including room bookings, newsletter subscriptions, and gallery previews, lacked proper feedback or routing. Invalid URLs also had no dedicated 404 fallback page.

---

## SPA Routes & Screen Overview

All navigation is handled client-side using `react-router-dom`, allowing users to navigate between pages without full page reloads.

### Home (`/`) — HomePage.jsx

Features a full-screen exterior hero banner with a scroll-parallax white SVG brand overlay, diagonal S-curve cascading photo showcase, hotel overview with the active promo code `ILOVEAIRO`, leadership team showcase, featured rooms, and an interactive guest reviews carousel accessible through `/#reviews`.

### Facilities (`/facilities`) — FacilitiesPage.jsx

Showcases the hotel's amenities and guest services, including 24/7 front desk assistance, Pinoy Breakfast by Estoria Manila, modern elevator access, air-conditioned rooms, high-speed Wi-Fi, and convenient access to Ermita and Roxas Boulevard.

### Accommodation (`/accommodation`) — AccommodationPage.jsx

Displays all five Airo Hotel Manila room categories with occupancy filters (All, Solo, Double/Twin), nightly rates in Philippine pesos, complete amenity lists, and direct booking links.

### Estoria Dining & Gallery (`/estoria-gallery`) — EstoriaGalleryPage.jsx

Highlights Pinoy Breakfast by Estoria Restaurant and Events Place at Anex Hotel. Includes a nine-photo gallery with category filters (Rooms, Exterior, Facilities, Dining), a smooth zoom-in lightbox viewer, and keyboard navigation.

### About & Team (`/about`) — AboutPage.jsx

Presents the hotel's background, strategic Ermita and Malate location guide, nearby landmarks and institutions, including the U.S. Embassy, Manila Bay, Rizal Park, Robinsons Place Manila, ManilaMed, PGH, MaDocs, and maritime hubs. Also features hospitality leadership profiles and direct contact details.

### Book / Inquire (`/contact`) — ContactPage.jsx

Provides an interactive reservation inquiry form that automatically pre-selects the chosen room through URL query parameters, applies the promo code `ILOVEAIRO`, and displays instant booking confirmation.

### 404 Not Found (`*`) — NotFoundPage.jsx

A wildcard fallback page that displays the mistyped URL path and provides quick SPA navigation buttons to return to active website pages.

---

## Reusable Custom Components

All reusable components are located in `src/components/` and are built strictly with standard HTML elements and Bootstrap CSS classes. No React Bootstrap or third-party UI component libraries are used.

### Navbar.jsx

A sticky crimson navigation bar with an 80px height, responsive mobile and tablet collapse menu using the XL breakpoint, scroll-reveal white SVG logo, SPA navigation through React Router's `NavLink` and hash routing, a Book / Inquire call-to-action button, and a prototype language selector dropdown.

### Footer.jsx

A full-width dark slate footer featuring the Airo Hospitality SVG brand mark, Manila street address, interactive newsletter subscription form, social media links, and a quick link to Estoria.

### ReviewsSection.jsx

An interactive multi-platform guest review carousel featuring All Reviews, TripAdvisor, Traveloka, Hotels.com, Booking.com, Expedia, and Agoda. Includes Previous and Next controls, star ratings, and expandable Read More / Show Less text.

### RoomCard.jsx

A reusable accommodation card displaying room images, nightly rates in Philippine pesos, occupancy badges, bed types, optional full amenity lists, and functional SPA action buttons.

### SectionHeader.jsx

A standardized section heading component featuring an eyebrow label, uppercase title, and subtitle.

---

## Installation & Setup Instructions

Follow these steps to run the project on Windows or macOS.

### Prerequisites

Make sure the following are installed:

- Node.js (version 18 or higher)
- npm
- Git

### 1. Clone the Repository

Open Terminal (macOS) or Command Prompt / PowerShell (Windows) and run:

git clone https://github.com/PrinceU-8/DSA-QUIZ-PRELIMS.git
cd DSA-QUIZ-PRELIMS


### 2. Install Dependencies

Install the required project dependencies:

npm install


### 3. Start the Development Server

Run the development server:

npm run dev


### 4. Open the Website

Open the local URL displayed in your terminal. The default Vite development address is:

http://localhost:5173


### 5. Build for Production (Optional)

To verify that the project is ready for production, run:

npm run build


---

## Technologies Used

- React (JavaScript)
- React Router DOM
- Bootstrap CSS
- Bootswatch (Lux Theme)
- Vite
- HTML5
- CSS3

ReadMe is written with the help of Gemini ai and Chat GPT. aux aux aux (PS. ako po nag lagay ng aux aux aux dw)