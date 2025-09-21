import React, { useContext } from 'react';
import List from '../../context/List';
import DataContext from '../../context/DataContext';
import TodoList from '../TodoList';
import ProgressList from '../ProgressList';
import DoneList from '../DoneList';
import './index.css'
const BoxStatus=()=>{
    const {activeCategory, filter, searchTerm} = useContext(DataContext);
    const { tasks } = useContext(List);

  let categoryTasks = tasks.filter(task => task.category === activeCategory);
  if (filter !== "All") {
  categoryTasks = categoryTasks.filter(task => task.priority === filter);
   }

   if (searchTerm.trim() !== "") {
  const lowerSearch = searchTerm.toLowerCase();
  categoryTasks = categoryTasks.filter(task =>
    task.title.toLowerCase().includes(lowerSearch) ||
    task.description?.toLowerCase().includes(lowerSearch) 
  );
}
    const todoTasks = categoryTasks.filter(task => task.status === "todo");
    const inProgressTasks = categoryTasks.filter(task => task.status === "inprogress");
    const doneTasks = categoryTasks.filter(task => task.status === "done");
 return (
    <>
    <div className='status-container'>
     <div className='todo-container'>
     <div className='todo-card'>
        <div className='todo-sider'>
        <spam className="dot1"></spam>
       <p className='todo-heading'>To Do</p>
       <p className='todo-count'>4</p>
       </div>
       <img 
       src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758422168/add-square_cuh6uk.png'
       alt='add-square'
       className='add-square-todo'
       />
     </div>
     <hr className='horzo-todo'/>
      <ul className='unorder-todo-list'>
        {todoTasks.map((task, index) => (
          <TodoList key={index} task={task} />
        ))}
      </ul>
     </div>
     <div className='progress-container'>
       <div className='progress-card'>
         <div className='progress-sider'>
          <spam className="dot2"></spam>
          <p className='progress-heading'>On Progress</p>
          <p className='progress-count'>3</p>
         </div>
       </div>
       <hr className='horzo-todo2'/>
        <ul className='unorder-todo-list'>
          {inProgressTasks.map((task, index) => (
            <ProgressList key={index} task={task} />
          ))}
        </ul>
     </div>
     <div className='done-container'>
       <div className='done-card'>
         <div className='done-sider'>
          <spam className="dot3"></spam>
          <p className='done-heading'>Done</p>
          <p className='done-count'>2</p>
         </div>
       </div>
       <hr className='horzo-todo3'/>
        <ul className='unorder-todo-list'>
          {doneTasks.map((task, index) => (
            <DoneList key={index} task={task} />
          ))}
        </ul>
     </div>
    </div>
    </>
 )
}

export default BoxStatus;