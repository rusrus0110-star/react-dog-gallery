🐶 React Dog Gallery

A React application that loads and displays random dog images using the Dog API.
The project demonstrates working with custom hooks, API integration, axios, and proper loading state management.

🚀 Features

Fetches 3 random dog images on initial load
Add new images dynamically
Refresh all images at once
Clear all images
Displays a live counter of loaded images
Separate loading states for:
Initial load
Adding a dog
Refreshing all dogs
Error handling using try/catch
Clean component architecture
Horizontal grid layout
Responsive UI

🛠 Tech Stack

React (Functional Components)
React Hooks (useState, useEffect)
Custom Hook (useDogs)
Axios
CSS (modular structure)
Vite

📡 API Used

Dog API:

https://dog.ceo/api/breeds/image/random

📁 Project Structure
src/
├── App.jsx
├── components/
│ ├── DogGallery.jsx
│ ├── DogList.jsx
│ ├── DogItem.jsx
│ └── Controls.jsx
├── hooks/
│ └── useDogs.js
├── services/
│ └── dogService.js
└── styles/
└── gallery.css

⚙️ Installation
npm install
npm install axios
npm run dev

🎯 Application Behavior

On page load, 3 random dogs are displayed.
Clicking Add Dog adds one new image to the gallery.
Clicking Refresh All replaces all images with new ones.
Clicking Clear All removes all images.
While data is loading, a loading indicator is shown.
The counter updates dynamically:
Loaded dogs: X

🧠 Concepts Demonstrated

Separation of concerns (UI / logic / API)
Custom React hook
Async/await with Promise.all
Controlled loading states
Clean component-based architecture
Scalable folder structure

📷 Preview

(Add a screenshot here)

![Preview](./screenshot.png)
