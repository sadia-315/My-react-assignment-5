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

 ## 🛠️ Built With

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
 ## live site link : https://my-react-assignment-5-ddxm.netlify.app/

 ### Question Answer :


 ### 1. What is JSX, and why is it used in React?

JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript. We use JSX in React because it makes our code easier to read and understand.

### 2. What is the difference between props and state?

Props and state are both used to handle data in React.

- **Props:** Props are used to pass data from a parent component to a child component.
- **State:** State is used to store and manage data inside a component. It can change over time.

### 3. What does the useState hook do, and where did you use it in this project?

The useState hook is used to manage data in a component. When the state changes, React updates the UI.

In my project, I used useState to manage the selected technologies in my stack.

### 4. What does the useEffect hook do, and why did you need it to load the JSON data?

The useEffect hook is used to perform side effects in React.

I used useEffect to load JSON data when my component was rendered. It helps me get the data and display it on my website.

### 5. Why does every item in a .map() list need a unique key prop?

React needs a unique key to identify each item in a list.

It helps React understand which item has changed, been added, or removed. It also helps React update the UI correctly.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means showing different content based on a condition.

In my project, I used conditional rendering to show an empty stack message when no technology was selected. When I add technologies, the message disappears and the selected items are displayed.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

We can pass data from a parent component to a child component using props.

To send something back, the parent passes a function to the child as a prop. Then the child calls that function to send data back to the parent.
