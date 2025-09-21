Project Title
Creative Upaay Dashboard

This is a React-based project management dashboard that helps you organize and track tasks for various projects. It features a responsive layout, including a sidebar for project navigation, a navbar for search and notifications, and a main content area for managing tasks across different statuses like "To Do", "In Progress", and "Done".

Features ✨
Project Categories: Easily switch between different projects like Mobile App, Website Redesign, and Design System using the sidebar.

Task Management: View tasks categorized by their status: To Do, On Progress, and Done.

Filtering: Filter tasks based on their priority (Low, High, All).

Search Functionality: Quickly find tasks by title or description using the search bar.

Context API: State management is handled efficiently using React's Context API, which allows for seamless data flow between components like Sidebar, Navbar, and FilterBar.

Folder Structure 📂
.
├── src/
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── index.css
│   │   │   └── index.js
│   │   ├── Navbar/
│   │   │   ├── index.css
│   │   │   └── index.js
│   │   ├── FilterBar/
│   │   │   ├── index.css
│   │   │   └── index.js
│   │   ├── BoxStatus/
│   │   │   ├── index.css
│   │   │   └── index.js
│   │   ├── TodoList/
│   │   │   └── index.js
│   │   ├── ProgressList/
│   │   │   └── index.js
│   │   └── DoneList/
│   │       └── index.js
│   ├── context/
│   │   ├── DataContext.js
│   │   └── List.js
│   ├── App.css
│   └── App.js
└── README.md
Core Technologies 💻
React: A JavaScript library for building user interfaces.

Context API: A React feature used for managing global state.

JavaScript (ES6+): Modern JavaScript for component logic.

CSS: For styling the components and creating a clean, modern UI.

Setup and Installation 🛠️
To get this project up and running on your local machine, follow these simple steps:

Clone the repository:

Bash

git clone <repository-url>
Navigate to the project directory:

Bash

cd <project-directory>
Install the dependencies:

Bash

npm install
Start the development server:

Bash

npm start
The app will now be running on http://localhost:3000. Open your browser to view it.

Usage Guide 📋
Navigate: Click on project names in the sidebar to view tasks for that specific category.

Search: Type into the search bar in the navbar to filter tasks by title or description.

Filter: Use the "Filter" dropdown in the filter bar to sort tasks by priority (Low, High, or All).

View Tasks: The main content area displays tasks organized by their status (Todo, On Progress, Done).

Future Enhancements 💡
Adding the ability to create, edit, and delete tasks.

Implementing drag-and-drop functionality to change task status.

Adding user authentication and multiple user support.

Integrating a backend for persistent data storage.