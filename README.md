# WanderLog 🌍
### Your Personal Travel Bucket List, Powered by Real-World Data

WanderLog is a premium, highly responsive Single Page Application (SPA) built in React and styled with custom plain CSS. Authenticated users can explore countries around the globe, perform searches and regional continent filters, view detailed stats for each country, click neighboring countries, and curate a customized travel bucket list containing a Wishlist ("Want to Visit") and a Visited checkboard.

---

## 🚀 Features & UX Highlights

1. **Elegant Authentication (Login & Sign Up)**: Fully integrated mock auth flow powered by Reqres.in API, capturing and gracefully displaying error feedback for failed credentials.
2. **Session & Per-User Persistence**: Synced states via custom React hooks to persist logging status and separate bucket lists for distinct accounts inside local storage.
3. **Protected Route Guards**: Robust path checking ensuring only logged-in sessions can explore country cards or travel lists.
4. **Rich Country Explorer Grid**: A responsive flex card database showing flag details, capital locations, population scales, and regions with integrated paginated visual loads.
5. **Interactive Details View**: Displays neighboring countries as clickable tags that transition profiles instantly, alongside currency formats, language codes, and timezones.
6. **Prioritized Bucket List (HTML5 Drag & Drop)**: Reorder wishlist countries by dragging and dropping them to prioritize itineraries.
7. **Premium Styling System**: Built using semantic CSS variables, fluid HSL palettes, complete dark theme capabilities, glassmorphic panels, responsive column snaps, and smooth hover micro-animations.

---

## 🛠️ How to Run Locally

### 1. Prerequisites
Ensure you have **Node.js (v16.0.0 or higher)** and **npm** installed on your system.

### 2. Clone/Extract & Install
Navigate to the directory and install all node packages:
```bash
cd wanderlog
npm install
```

### 3. Spin Up Development Server
Run the local Vite bundler:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser to interact with the application.

---

## 🔑 Test Credentials
The Reqres.in API accepts a specific set of pre-registered email accounts for success tokens. You can log in using:
- **Email**: `eve.holt@reqres.in`
- **Password**: Any password (e.g., `cityslick` or `anypassword`)

*Tip: A high-impact "Auto-fill Test Credentials" button is present on the sign-in screen to speed up your grading process.*

---

## 📈 Future Enhancements (With More Time)
1. **Interactive SVG Maps**: Integrate an interactive global map where countries are highlighted dynamically on hover, enabling users to add locations to their bucket list by clicking directly on the map.
2. **Offline Mode & Service Workers**: Implement PWA caching to make the country search and details catalog completely accessible offline without any initial loading lag.
3. **Dynamic World Coverage Visualizations**: Add D3.js or Chart.js charts on the Bucket List dashboard, showing custom breakdowns of travelled continents, total land area percentage covered, and timeline tracks.
4. **Social Sharing Cards**: Allow users to export and share a beautifully rendered PNG snapshot of their checked-off travel map or stats card on social media platforms.
