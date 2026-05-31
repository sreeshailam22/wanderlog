# WanderLog 🌍
### Your Personal Travel Bucket List, Powered by Real-World Data

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?style=for-the-badge&logo=github)](https://github.com/sreeshailam22/wanderlog)
[![Live Deployed App](https://img.shields.io/badge/Live-Demo%20Application-success?style=for-the-badge&logo=githubpages)](https://sreeshailam22.github.io/wanderlog/)

WanderLog is a premium, highly responsive Single Page Application (SPA) built in React and styled with custom plain CSS. Authenticated users can explore countries around the globe, search and filter them, view detailed statistics, click bordering countries to hop profiles, and curate a personal travel bucket list.

---

## 🔗 Quick Access for Recruiters & Reviewers

- **Live Deployed Link**: [sreeshailam22.github.io/wanderlog/](https://sreeshailam22.github.io/wanderlog/)
- **GitHub Repository**: [github.com/sreeshailam22/wanderlog](https://github.com/sreeshailam22/wanderlog)
- **⚡ Recruiter One-Click Access**: I have added a prominent **`Browse as Guest (No Login Required)`** button on the Login page. Click it to bypass auth and load all dashboards, travel maps, and search grids instantly!
- **🔑 Test Credentials**: If you prefer the standard authentication flow:
  - **Email**: `eve.holt@reqres.in`
  - **Password**: Any password (e.g. `cityslick`)
  - *Tip: There is a convenient "Auto-fill Test Credentials" button available as well!*

---

## 🚀 Features & Technical Implementation

| Feature | Description | Stack / Tech Used |
| :--- | :--- | :--- |
| **Authentication Flow** | Integrated register/login endpoints with error logging. | Reqres.in mock auth API |
| **Session Persistence** | Separate travel logs saved per-user so switching profiles loads their unique bucket list. | Custom `useLocalStorage` & Context API |
| **Protected Route Guards** | Private routes ensuring that anonymous sessions cannot bypass login pages. | React Router DOM `Outlet` & `Navigate` |
| **Dynamic Database Search** | Filters list by country name, official name, or capital city in real time. | Optimized caching client-side search |
| **Continent Grid Filter** | Switchable navigation pills (All, Africa, Americas, Asia, Europe, Oceania). | HSL dynamic theme pills |
| **Interactive Detail Profiles** | Comprehensive statistics (Currency, Timezones, Languages, Capital, Population). | REST Countries v3.1 API |
| **Border Country Hopping** | CCA3 border lists are resolved into **common country names** as clickable badges. | In-memory lookup dictionaries |
| **Prioritized Wishlist** | Rank your travel itineraries by dragging and dropping cards dynamically. | Native HTML5 Drag and Drop events |
| **Travel Coverage Metrics** | Sums travelled populations against total world population to output coverage. | Summing reducers (e.g. `1.24%` coverage) |
| **Dynamic UI Design** | Sticky headers, glowing glassmorphic sections, custom scrollbars, and theme selectors. | Premium Plain CSS HSL variable systems |
| **Light & Dark Mode** | Persistent visual styling with manual triggers and automatic OS system checks. | `document.body` dark class switches |

---

## 🛠️ How to Run Locally

### 1. Prerequisites
Ensure you have **Node.js (v16.0.0 or higher)** and **npm** installed on your system.

### 2. Clone & Install
```bash
git clone https://github.com/sreeshailam22/wanderlog.git
cd wanderlog
npm install
```

### 3. Spin Up Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 📈 Future Roadmaps (With More Time)
1. **Interactive SVG Travel Maps**: Render a dynamic global map highlighting visited countries upon click, allowing direct bucket additions from the map visualization.
2. **Offline Native Caching**: Implement Service Worker PWAs to make the country exploration database accessible entirely offline without network requirements.
3. **Visualized Travels**: Display responsive D3.js or Chart.js charts on the travel list page representing travelled continents, total land area covered, and travel timeline paths.
