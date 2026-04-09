# 📅 Interactive Wall Calendar

A polished, responsive **Interactive Wall Calendar component** built using **Next.js, TypeScript, and Tailwind CSS** — designed to combine aesthetics with functionality.

---

## ✨ Overview

This project reimagines a traditional **wall calendar** as a modern web component.
It blends a **warm, paper-inspired UI** with **interactive features** like date range selection and persistent notes.

The goal was to create a component that feels **production-ready**, visually engaging, and user-friendly across devices.

---

## 🚀 Features

### 🎨 Wall Calendar Aesthetic

* Hero image that changes based on the month
* Warm paper-like background with elegant typography
* Clean layout inspired by physical calendars

---

### 📅 Interactive Calendar

* Monthly view with navigation
* Smooth transitions between months
* Highlighted weekends and holidays

---

### 🔵 Date Range Selection

* Click to select start and end dates
* Visual highlight for:

  * Start date
  * End date
  * Selected range
* Hover preview for better UX

---

### 📝 Notes Section

* Add and manage monthly notes
* Optional notes for selected date range
* Data persistence using `localStorage`

---

### 🌙 Dark / Light Mode

* Toggle between themes
* Maintains visual consistency and readability

---

### 📱 Fully Responsive

* Desktop: structured multi-panel layout
* Mobile: stacked layout with touch-friendly interactions

---

### ✨ Micro-interactions

* Smooth hover and click feedback
* Subtle animations for enhanced user experience

---

## 🛠 Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Animations:** Framer Motion
* **Date Handling:** date-fns
* **Icons:** lucide-react

---

## 📂 Project Structure

```bash
app/
components/
  ├── CalendarGrid.tsx
  ├── CalendarHeader.tsx
  ├── DayCell.tsx
  ├── HeroSection.tsx
  ├── NotesPanel.tsx
lib/
  ├── dateUtils.ts
public/
styles/
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/wall-calendar.git
cd wall-calendar
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

```bash
http://localhost:3000
```

---

## 🧠 Key Implementation Details

### 📌 Date Range Logic

* First click sets the **start date**
* Second click sets the **end date**
* Range is dynamically calculated and highlighted

---

### 📌 State Management

* React hooks (`useState`, `useEffect`)
* Local storage for notes persistence

---

### 📌 Responsiveness

* Tailwind utility classes
* Flexible layouts using Flexbox/Grid

---

## 🎯 Design Approach

* Focus on **clarity and usability**
* Maintain strong **visual hierarchy**
* Use **minimal but effective animations**
* Ensure **accessibility and responsiveness**

---

## 📸 Demo

👉 (Add your Loom or YouTube link here)

---

## 🌐 Live Demo (Optional)

👉 (Add deployed link — Vercel recommended)

---

## 💡 Future Improvements

* Drag-based date selection
* Calendar event integration
* Multi-user collaboration
* Export functionality (PDF/Image)

---

## 🙌 Final Thoughts

This project focuses on balancing:

* Clean UI ✨
* Smooth UX 🎯
* Maintainable code 🧩

Built as part of a frontend engineering challenge to demonstrate practical skills in modern web development.

---

## 👤 Author

**Sreeja Bussa**

---

⭐ If you found this project interesting, feel free to explore and improve it!
