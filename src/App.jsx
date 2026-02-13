import React, { useState } from 'react'
import TaskCard from './TaskCard'


const App = () => {

  const [tasks, setTasks] = useState([])

  const [title, setTitle] = useState('')

  const submit=(e)=>{
    e.preventDefault()
    setTasks([...tasks,title])
    console.log(tasks)
    setTitle('')
  }

  const del=(e,tasks,index)=>{
    e.preventDefault()
    const newTasks=tasks.filter((task,i)=>i!==index)
    setTasks(newTasks)
  }

  return (
    <div className='bg-black min-h-screen text-white w-full'>
        <form className='flex flex-col gap-5 p-5' onSubmit={(e)=>{
          submit(e)
        }}> 
          <input type="text" 
          placeholder='Enter Task' 
          value={title}
          className='p-5 text-2xl'
          onChange={(e)=>{
            setTitle(e.target.value);
          }}
          />
        </form>
        <div id="card" className='flex flex-wrap w-screen justify-start p-5'>
          {tasks.map((task,index)=>(
            <TaskCard key={index} task={task} id={index} del={del} tasks={tasks}/>
          ))}
        </div>
    </div>
  )
}

export default App