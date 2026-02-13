import React from 'react'

const TaskCard = (props) => {
  return (
    <div className='h-70 w-50 bg-amber-200 mx-5 my-2 rounded-2xl bg-[url(https://i.pinimg.com/736x/cd/01/e4/cd01e4ab05e90452e1bfc563cfa55dad.jpg)] bg-cover p-5 flex flex-col justify-between'>
      <h1 className='text-black wrap-break-word font-bold text-2xl'>{props.task}</h1>
      <button className='w-30 h-10 bg-amber-700 cursor-pointer active:scale-95 text-amber-200 rounded-xl' onClick={(e)=>{props.del(e,props.tasks,props.id)}}>Delete</button>
    </div>
  )
}

export default TaskCard