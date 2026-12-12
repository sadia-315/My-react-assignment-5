Project Name : my-react-app

## 📖 About the Project

**Dev Stack** is a responsive React website for exploring modern web technologies. It shows 15 frontend, backend, database, language, styling, DevOps and tooling options as cards. Each card shows the technology's icon, badge, category, difficulty and rating. You can add any technology to a personal **Your Stack** list, remove it again, or clear the whole list at once.

The technology data lives in a JSON file and is loaded when the app starts, so nothing is hardcoded inside the components.

✨ Key Features

- 🧭 **Sticky navbar** with a mobile hamburger menu
- 🎯 **Hero banner** with a two-tone gradient heading and call-to-action buttons
- 🃏 **Technology cards** in a responsive grid (3 columns on desktop, 2 on tablet, 1 on mobile)
- ➕ **Add to Stack** with duplicate protection; added cards are highlighted and their button is disabled
- ❌ **Remove one or remove all** from the Your Stack panel
- 🔔 **Toast alerts** for add, duplicate, remove and remove all
- ⏳ **Loading spinner** while the JSON data is fetched
- 🎨 **One shared gradient** (orange → pink → violet) defined in a single CSS variable

 🛠️ Built With

| Tool | Purpose |
|---|---|
| React 18 | UI components and hooks |
| Vite | Dev server and build tool |
| React-Toastify | Alert notifications |
| CSS custom properties | Theming with one shared gradient |
| JSON | Technology data |

📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # sticky navbar + mobile menu
│   ├── Hero.jsx        # banner section
│   ├── TechCard.jsx    # one technology card
│   ├── YourStack.jsx   # selected stack panel
│   ├── Footer.jsx      # footer links and brand
│   └── Logo.jsx        # DS logo mark
├── App.jsx             # data loading and stack logic
├── main.jsx            # app entry point
└── index.css           # global styles and theme
public/
└── data/technologies.json
```

## 🚀 Getting Started

# clone the repo
git clone https://github.com/sadia-315/My-react-assignment-5.git


Then open `http://localhost:5173`
 live link : https://my-react-assignment-5-ddxm.netlify.app/
