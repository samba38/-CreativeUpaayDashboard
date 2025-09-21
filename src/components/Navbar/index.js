import React, { useContext } from 'react';
import DataContext from '../../context/DataContext';
import './index.css'
const Navbar=()=>{
   const { searchTerm, setSearchTerm } = useContext(DataContext);
 return (
    <>
    <div className='header-container'>
        <div className='search-container'>
            <img 
            src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758418566/search-normal_qwkkfa.png'
            alt='search'
            className='search-img'
            />
           <input type='Search' className='search-input' placeholder='Search for anything...' value={searchTerm}  onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
       <div className='hangbar-conatiner'>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758419175/calendar-2_2x_jcvnfr.png'
         alt='calendar'
         className='hangbar-images'
         />
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758419208/message-question_m7t1hx.png'
         alt='message'
         className='hangbar-images'
         />
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758419257/notification_kceotu.png'
         alt='notification'
         className='hangbar-images'
         />
       </div>
       <div className='profile-container'>
         <div>
            <h1 className='profile-name'>Palak Jain</h1>
            <p className='profile-adress'>Rajathan, India</p>
         </div>
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758419711/Mask_Group_jvtpck.png'
         alt='profile'
         className='profile-img'
         />
         <img 
         src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758419746/arrow-down_hq1fzt.png'
         alt='arrow'
         className='profile-arrow'
         />
       </div>
    </div>
    <hr className='horzontail-nav'/>
  </>
 )
}

export default Navbar