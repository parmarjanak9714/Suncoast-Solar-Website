# Suncoast Energy – Solar Website

## Project Overview

Suncoast Energy is a responsive solar energy website designed for homeowners and commercial property owners in Goa.

The website helps visitors understand rooftop solar solutions and request a site visit through an enquiry form.

## Technologies Used

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Website Pages

1. **Home Page (`/`)** – Introduction to Suncoast Energy and navigation to residential and commercial solar solutions.
2. **Residential Solar (`/residential-solar`)** – Information about rooftop solar, battery backup and site visit preparation.
3. **Commercial Solar (`/commercial-solar`)** – Solar information for hotels and resorts, including energy requirements and site visit preparation.

## SEO Details

| Page | Primary Search Phrase |
|---|---|
| Home | Solar Company in Goa |
| Residential | Home Solar Installation in Goa |
| Commercial | Commercial Solar Installation in Goa |

**Search Intent**

- Home: Visitors searching for a solar company in Goa want to explore solar solutions for their property.
- Residential: Homeowners searching for home solar installation in Goa want to understand rooftop solar options and installation preparation.
- Commercial: Business owners searching for commercial solar installation in Goa want to understand solar suitability for their business property.

## Main Functionality

- Responsive website layout.
- Navigation between three pages.
- Site visit enquiry form on Residential and Commercial pages.
- Client-side required field validation.
- Server-side validation for name, contact method and property type.
- Enquiry data stored in MongoDB.
- Success and error messages after form submission.

## Project Structure

```text
Suncoast-Solar-Website/
├── client/
│   ├── src/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
├── server/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Local Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/parmarjanak9714/Suncoast-Solar-Website
cd Suncoast-Solar-Website
```

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder with:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

## Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB database connection string |

Do not commit `.env` files or database credentials to GitHub.

## API Endpoint

**POST** `/api/enquiries`

Accepts:

- name
- contactMethod
- propertyType

Property types: Residential, Commercial, Industrial.

Successful enquiries are saved in MongoDB.

## Testing the Enquiry Form

1. Open the Residential or Commercial page.
2. Enter a dummy name and valid email or phone number.
3. Submit the site visit request.
4. Check the success message.
5. Verify that the enquiry is saved in MongoDB.

## Deployment

Frontend: https://suncoast-solar-website.vercel.app/

Backend: https://suncoast-solar-website.onrender.com

## Project Handover

**Time Spent:** 6 hours

**Project Start Date:**  07 December 2026

**Project End Date:**  09 December 2026

**My Contribution:** I developed the React frontend, created the Express backend, implemented server-side validation and connected the enquiry form with MongoDB.

**Tools and Services Used:** VS Code, Git, GitHub, React, Node.js, Express.js, MongoDB and AI assistance.

**Prioritized Pre-launch Improvement:** Add automated tests for enquiry validation and submission to improve reliability before production launch.
