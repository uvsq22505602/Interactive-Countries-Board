# Country Explorer (Vanilla JS & PHP)

An interactive, responsive web application that displays, filters, and analyzes country data. This project was developed as a university assignment at the **University of Angers**, focusing on advanced DOM manipulation, asynchronous programming, and client-server data exchange.

---

## 🚀 Key Features

- **Dynamic Data Display**: Users can toggle the grid view to display country names, ISO codes, or flags encoded in Base64.
- **Advanced Filtering**: Live filtering logic that automatically updates the visible grid cells based on the selected continent without reloading the page.
- **Asynchronous Data Hydration**: Uses the modern JavaScript **Fetch API** to retrieve country codes from a local JSON file on load.
- **Client-Server Integration**: Clicking on any country cell triggers an asynchronous HTTP POST/GET request to a PHP backend (`country_features.php`), fetching and rendering specific metrics like life expectancy and government type.

---

## 🛠️ Technologies & Concepts Used

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3 (Flexbox for responsive layouts).
- **Backend**: PHP (JSON responses encoding API features).
- **Asynchronous JS**: Promises, `fetch()`, and JSON parsing.
- **Data Manipulation**: High-performance array structures (`Array.from`, `.map()`, `.forEach()`, `.filter()`).

---

## 📂 Project Architecture

- `country.html` - Main structural markup and dynamic data table.
- `country.css` - Custom styles and responsive layout grid.
- `country.js` - Core application logic, event listeners, and API integration (Implemented entirely by me).
- `country_features.php` - Backend script handling asynchronous country metrics lookup.
- `country_codes.json` & `country_flags.js` - Structured raw data sources.

---

## 👤 Credits & Context
- **Academic Framework**: L3 Computer Science - Web Development Unit, University of Angers.
- **Course Director**: David Lesaint.
- **Developer**: Nassim SIZIANI (Logic implementation inside `country.js`).
