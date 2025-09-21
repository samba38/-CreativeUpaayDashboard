import React from 'react'

const DataContext = React.createContext({
  activeCategory: "Mobile",    
  setActiveCategory: () => {},
  filter: "All",          
  setFilter: () => {},
  searchTerm: "",
  setSearchTerm: () => {},   
});

export default DataContext;