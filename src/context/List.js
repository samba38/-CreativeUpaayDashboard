import React from 'react' 
const initialList = [
  { id: 1, title: "Brainstorm", description: "Brainstorming helps generate creative ideas for your mobile project.", priority: "Low", status: "todo", comments: 2, files: 1, category: "Mobile" },
  { id: 2, title: "Research", description: "User research helps you understand your audience and design effectively.", priority: "High", status: "todo", comments: 4, files: 2, category: "Mobile" },
  { id: 3, title: "Wireframe", description: "Wireframes provide a visual blueprint of your mobile app layout.", priority: "Medium", status: "todo", comments: 3, files: 0, category: "Mobile" },
  { id: 4, title: "Prototype", description: "Prototyping lets you test your mobile app interactions early.", priority: "Low", status: "inprogress", comments: 2, files: 1, category: "Mobile" },
  { id: 5, title: "UI Review", description: "UI review ensures your mobile design is consistent and user-friendly.", priority: "High", status: "inprogress", comments: 3, files: 2, category: "Mobile" },
  { id: 6, title: "Backend", description: "Setting up the backend supports app functionality and data storage.", priority: "Medium", status: "inprogress", comments: 4, files: 3, category: "Mobile" },
  { id: 7, title: "Frontend", description: "Frontend integration connects your UI with backend services.", priority: "High", status: "done", comments: 5, files: 2, category: "Mobile" },
  { id: 8, title: "Testing", description: "Testing helps identify bugs and ensures app quality.", priority: "Medium", status: "done", comments: 3, files: 1, category: "Mobile" },
  { id: 9, title: "Deployment", description: "Deployment publishes your mobile app to users.", priority: "Low", status: "done", comments: 4, files: 2, category: "Mobile" },

  // ===== Website Redesign =====
  { id: 10, title: "Brainstorm", description: "Brainstorming helps generate innovative ideas for your website.", priority: "Low", status: "todo", comments: 2, files: 1, category: "Website Redesign" },
  { id: 11, title: "Research", description: "User research identifies the needs of your website audience.", priority: "High", status: "todo", comments: 3, files: 1, category: "Website Redesign" },
  { id: 12, title: "Wireframe", description: "Wireframes define the layout and structure of your website.", priority: "Medium", status: "todo", comments: 4, files: 0, category: "Website Redesign" },
  { id: 13, title: "Prototype", description: "Prototyping allows testing website interactions before final design.", priority: "Low", status: "inprogress", comments: 2, files: 1, category: "Website Redesign" },
  { id: 14, title: "UI Review", description: "UI review ensures your website is visually consistent.", priority: "High", status: "inprogress", comments: 5, files: 2, category: "Website Redesign" },
  { id: 15, title: "Backend", description: "Backend setup provides server-side functionality for the website.", priority: "Medium", status: "inprogress", comments: 3, files: 1, category: "Website Redesign" },
  { id: 16, title: "Frontend", description: "Frontend integration connects website UI to backend systems.", priority: "High", status: "done", comments: 4, files: 2, category: "Website Redesign" },
  { id: 17, title: "Testing", description: "Testing ensures your website works correctly across devices.", priority: "Medium", status: "done", comments: 3, files: 1, category: "Website Redesign" },
  { id: 18, title: "Deployment", description: "Deployment makes your website live for users.", priority: "Low", status: "done", comments: 2, files: 1, category: "Website Redesign" },

  // ===== Design System =====
  { id: 19, title: "Brainstorm", description: "Brainstorming helps define the components and guidelines for your design system.", priority: "Low", status: "todo", comments: 3, files: 1, category: "Design System" },
  { id: 20, title: "Research", description: "Research helps identify design patterns and user needs for consistency.", priority: "High", status: "todo", comments: 4, files: 2, category: "Design System" },
  { id: 21, title: "Wireframe", description: "Wireframes visualize components and layouts of your design system.", priority: "Medium", status: "todo", comments: 2, files: 0, category: "Design System" },
  { id: 22, title: "Prototype", description: "Prototyping tests component interactions in your design system.", priority: "Low", status: "inprogress", comments: 3, files: 2, category: "Design System" },
  { id: 23, title: "UI Review", description: "UI review ensures your design system is cohesive and user-friendly.", priority: "High", status: "inprogress", comments: 5, files: 3, category: "Design System" },
  { id: 24, title: "Backend", description: "Backend setup supports dynamic components in your design system if needed.", priority: "Medium", status: "inprogress", comments: 4, files: 1, category: "Design System" },
  { id: 25, title: "Frontend", description: "Frontend integration applies design system components in real projects.", priority: "High", status: "done", comments: 5, files: 2, category: "Design System" },
  { id: 26, title: "Testing", description: "Testing ensures components in your design system work correctly.", priority: "Medium", status: "done", comments: 3, files: 1, category: "Design System" },
  { id: 27, title: "Deployment", description: "Deployment publishes your design system for team usage.", priority: "Low", status: "done", comments: 2, files: 1, category: "Design System" },

  // ===== Wireframes =====
  { id: 28, title: "Brainstorm", description: "Brainstorming helps plan the wireframes for your project.", priority: "Low", status: "todo", comments: 2, files: 1, category: "Wireframes" },
  { id: 29, title: "Research", description: "Research ensures wireframes meet user needs effectively.", priority: "High", status: "todo", comments: 3, files: 1, category: "Wireframes" },
  { id: 30, title: "Wireframe", description: "Wireframes provide the blueprint for layouts and navigation.", priority: "Medium", status: "todo", comments: 4, files: 0, category: "Wireframes" },
  { id: 31, title: "Prototype", description: "Prototyping allows testing wireframe flows and interactions.", priority: "Low", status: "inprogress", comments: 3, files: 1, category: "Wireframes" },
  { id: 32, title: "UI Review", description: "UI review ensures wireframes align with design standards.", priority: "High", status: "inprogress", comments: 5, files: 2, category: "Wireframes" },
  { id: 33, title: "Backend", description: "Backend setup integrates wireframes with functional data if needed.", priority: "Medium", status: "inprogress", comments: 4, files: 1, category: "Wireframes" },
  { id: 34, title: "Frontend", description: "Frontend integration converts wireframes into working UI.", priority: "High", status: "done", comments: 5, files: 2, category: "Wireframes" },
  { id: 35, title: "Testing", description: "Testing ensures wireframe interactions are functional.", priority: "Medium", status: "done", comments: 3, files: 1, category: "Wireframes" },
  { id: 36, title: "Deployment", description: "Deployment publishes the wireframes or prototypes for review.", priority: "Low", status: "done", comments: 2, files: 1, category: "Wireframes" },
];

const List=React.createContext({
  tasks: initialList,
  
});

export default List;