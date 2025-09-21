import './index.css'
const ProgressList=(props)=>{
 const {task}=props
 const {title,description,priority,status,comments,files,category}=task
 return (
    <>
    <li className='progress-list'>
      <div className='progress-file-card'>
        <div className='progress-file-priority-card'>
          <p className='progress-file-priority'>{priority}</p>
          <p className='progress-file-dots'>...</p>
          </div>
        <div>
          <h1 className='progress-file-title'>{title}</h1>
          <p className='progress-file-description'>{description}</p>
           </div>
        <div className='progress-file-comment-section'>
            <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758452427/Group_633_pwhjdo.png'
          alt='group'
          className='progress-file-group-img'
          />
          <div className='progress-comment-card'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758375414/message_efgphn.png'
          alt='message'
          className='progress-file-message-img'
          />
          <spam className='progress-file-message-spam'>{comments} comments</spam>
          </div>
          <div className='progress-comment-card'>
          <img 
          src='https://res.cloudinary.com/dqpacvvei/image/upload/v1758452491/Group_628_sosfoz.png'
          alt='message'
          className='progress-file-message-img'
          />
          <spam className='progress-file-message-spam'>{files} files</spam>
          </div>
        </div>
      </div>
    </li>
    </>
 )
}

export default ProgressList;