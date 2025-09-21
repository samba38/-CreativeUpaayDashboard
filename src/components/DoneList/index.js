import './index.css'
const DoneList=(props)=>{
 const {task}=props
 const {title,description,priority,status,comments,files,category}=task 
 return (
    <li className='done-list'>
      <div className='done-file-card'>
        <div className='done-file-priority-card'>
          <p className='done-file-priority'>{priority}</p>
          <p className='done-file-dots'>...</p>
          </div>
        <div>
          <h1 className='done-file-title'>{title}</h1>
          <p className='done-file-description'>{description}</p>
           </div>
        <div className='done-file-comment-section'>
            <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758452427/Group_633_pwhjdo.png'
          alt='group'
          className='done-file-group-img'
          />
          <div className='done-comment-card'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375414/message_efgphn.png'
          alt='message'
          className='done-file-message-img'
          />
          <spam className='done-file-message-spam'>{comments} comments</spam>
          </div>
          <div className='done-comment-card'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758452491/Group_628_sosfoz.png'
          alt='message'
          className='done-file-message-img'
          />
          <spam className='done-file-message-spam'>{files} files</spam>
          </div>
        </div>
      </div>
    </li>
 )
}

export default DoneList;