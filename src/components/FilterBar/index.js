import { useContext } from "react";
import DataContext from "../../context/DataContext";
import './index.css'
const FilterBar=()=>{
  const { filter, setFilter, activeCategory } = useContext(DataContext);
  return (
    <>
     <div className='filter-container'>
       <div className='mobile-app-container'>
        <div className='modile-app-card'>
           <h1 className='mobile-app-heading'>{activeCategory} App</h1>
           <img 
           src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758421985/arrow-square-up_kkaovx.png'
           alt='arrow'
           className='mobile-app-img'
           />
           <img 
           src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758422010/Group_626_2x_kpyfve.png'
           alt='group'
           className='mobile-app-img'
           />
        </div>
        <div className='mobile-app-card2'>
            <button className='add-button'>
                <img 
                src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758422168/add-square_cuh6uk.png'
                alt='add'
                className='add-img'
                />
            </button>
               <p className='mobile-invite'>Invite</p>
               <img 
               src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758422121/Group_642_2_caq1qf.png'
               alt='group'
               className='mobile-invite-img'
               />
        </div>
      </div>
       <div className='filter-card'>
        <div className='filter-drop-downs'>
        <div className='filter-select-container'>
          <img 
            src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758425327/filter_awlzx2.png'
            alt='filter'
            className='filter-select-img'
            />
         <select className='filter-select-input' value={filter}  onChange={(e) => setFilter(e.target.value)}>
         <option  disabled selected className='filter-options'> 
            Filter
            </option>
          <option value="All">All</option>
          <option value="Low">Low</option>
          <option value="High">High</option>
          <option value="Completed">Completed</option>
         </select>
        </div>
        <div className='filter-calender-container'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758425337/calendar_jko3cj.svg'
          alt='calendar'
          className='filter-calender-img'
          />
          <select className='filter-select-input'>
            <option value='Today' className='filter-options'>Today</option>
          </select>
        </div>
        </div>
        <div className='filter-share-card'>
            <button className='filter-share-btn'>
              <img 
              src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758426976/calendar_igqqdd.svg'
              alt='share'
              className='filter-share-img'
              />
              Share
            </button>
            <hr/>
            <img 
            src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758427250/Group_612_hk7gna.png'
            alt='group'
            className='filter-group-img'
            />
            <img 
            src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758427272/Group_611_jgrgh2.png'
            alt='group'
            className='filter-group-img2'
            />
        </div>
       </div>
     </div>
     
    </>
  )
}

export default FilterBar;