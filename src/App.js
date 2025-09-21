import React, { useState } from 'react';
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import FilterBar from './components/FilterBar'
import BoxStatus from './components/BoxStatus'
import DataContext from './context/DataContext';
import './App.css';

function App() {
  const [activeCategory, setActiveCategory] = useState("Mobile");
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <DataContext.Provider value={{ activeCategory, setActiveCategory, filter, setFilter, searchTerm, setSearchTerm }}>
      <div className="App-container">
        <Sidebar />
        <div className="App-card">
          <Navbar />
          <FilterBar />
          <BoxStatus/>
        </div>
      </div>
    </DataContext.Provider>
  );
}

export default App;
