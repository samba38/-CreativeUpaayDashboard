import './index.css'
const TodoList=(props)=>{
    const {task}=props
    const {title,description,priority,status,comments,files,category}=task
    const filters=files===2 ? 'dots-background':'dots-group'
    const filters2=files===2 ? 'todo-file-card': 'todo-file-card1'
    return (
        <li className={`${filters}`}>
          <div className={`${filters2}`}>
          <div className='todo-file-priority-card'>
          <p className='todo-file-priority'>{priority}</p>
          <p className='todo-file-dots'>...</p>
          
          </div>
          <div>
          <h1 className='todo-file-title'>{title}</h1>
          <p className='todo-file-description'>{description}</p>
           </div>
           <div className='todo-file-comment-section'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758452427/Group_633_pwhjdo.png'
          alt='group'
          className='todo-file-group-img'
          />
          <div className='file-comment-card'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375414/message_efgphn.png'
          alt='message'
          className='todo-file-message-img'
          />
          <spam className='todo-file-message-spam'>{comments} comments</spam>
          </div>
          <div className='file-comment-card'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758452491/Group_628_sosfoz.png'
          alt='message'
          className='todo-file-message-img'
          />
          <spam className='todo-file-message-spam'>{files} files</spam>
          </div>
          </div>
        </div>
        </li>
    )

}

export default TodoList