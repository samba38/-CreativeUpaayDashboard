import { useState, useContext } from "react";
import DataContext from "../../context/DataContext";
import './index.css'
const categories = ["Mobile", "Website Redesign", "Design System", "Wireframes"];
const Sidebar=()=>{
  const{activeCategory, setActiveCategory}=useContext(DataContext)
  const handleClick = (category) => {
    setActiveCategory(category);
  };
  
 return (
    <div className='sidebar-container'>
      <div className='sidebar-project-card1'>
        <img 
        src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758374536/Group_7_kvdyg9.png'
        className='sidebar-logo'
        alt='logo'
        />
        <h1 className='sidebar-project-heading'>Project M.</h1>
     </div>
     <hr className='horzintal-line-sidebar'/>
     <ul className='sidebar-nav-items'>
       <li className='sidebar-nav-items-list'>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375358/category_pzicfm.png'
         alt='home'
         className='sidebar-nav-items-img'
         />
         <p className='sidebar-nav-items-heading'>Home</p>
       </li>
       <li className='sidebar-nav-items-list'>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375414/message_efgphn.png'
         alt='messages'
         className='sidebar-nav-items-img'
         />
         <p className='sidebar-nav-items-heading'>Messages</p>
       </li>
       <li className='sidebar-nav-items-list'>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375449/task-square_skmszk.png'
         alt='tasks'
         className='sidebar-nav-items-img'
        />
         <p className='sidebar-nav-items-heading'>Tasks</p>
       </li>
       <li className='sidebar-nav-items-list'>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375497/profile-2user_qxjp72.png'
         alt='members'
         className='sidebar-nav-items-img'
         />
         <p className='sidebar-nav-items-heading'>Members</p>
       </li>
       <li className='sidebar-nav-items-list'>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375508/setting-2_ae1etn.png'
         alt='settings'
         className='sidebar-nav-items-img'
        />
         <p className='sidebar-nav-items-heading'>Settings</p>
       </li>
     </ul>
     <hr className='horzintal-line-sidebar'/>
     <div className='sidebar-project-items'>
       <div className='sidebar-project-card2'>
         <h1 className='sidebar-project-heading'>my projects</h1>
         <button className='sidebar-project-add-btn'>
            <img 
            src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758376981/add-square_rk4nxg.png'
            alt='add'
            className='sidebar-project-add-img'
            />
         </button>
       </div>
       <ul className={`${activeCategory === 'Mobile' ? 'sidebar-project-items-unorder1' : ''}`}>
        <li className='sidebar-project-items-list1'>
            <span class="dot-circle"></span>
          <button className="actives-btn" onClick={() => handleClick("Mobile")}>
           <h1 className='sidebar-project-items-list-heading1'>Mobile App</h1>
          </button>
           <p className='sidebar-project-items-dots'>...</p>
           
        </li>
        </ul> 
       
        <ul className={`sidebar-project-items-unorder2 ${activeCategory === 'Website Redesign' ? 'sidebar-project-items-unorder1' : ''}`}>
        <li className='sidebar-project-items-list'>
          <button className="actives-btn" onClick={() => handleClick("Website Redesign")}>
            <h1 className='sidebar-project-items-list-heading2'>Website Redesign</h1>
          </button>
           
        </li>
        </ul>
        <ul className={`sidebar-project-items-unorder3 ${activeCategory === 'Design System' ? 'sidebar-project-items-unorder1' : ''}`}>
        <li className='sidebar-project-items-list'>
          <button className="actives-btn" onClick={() => handleClick("Design System")}>
            <h1 className='sidebar-project-items-list-heading2'>Design System</h1>
          </button>
           
        </li>
        </ul>
        <ul className={`sidebar-project-items-unorder4 ${activeCategory === 'Wireframes' ? 'sidebar-project-items-unorder1' : ''}`}>
        <li className='sidebar-project-items-list'>
          <button className="actives-btn" onClick={() => handleClick("Wireframes")}>
            <h1 className='sidebar-project-items-list-heading2'>Wireframes</h1>
          </button>
           
        </li>
       </ul>
     </div>
      <div className='sidebar-quotes-container'>
        <div className='sidebar-quotes-card'>
            <img 
            src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758381767/lamp-on_ocynms.png'
            alt='lamp'
            className='sidebar-quotes-lam-img'
            />
            <h1 className='sidebar-quotes-heading'>Thoughts Time</h1>
            <p className='sidebar-quotes-paragraph'>We don’t have any notice for you, till then you can share your thoughts with your peers.</p>
            <button className='sidebar-quotes-btn'>Write a message</button>
        </div>
      </div>
    </div>
 )
}

export default Sidebar