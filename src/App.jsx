import { useState ,} from 'react'
import {TodoList} from './TodoList';
import {TodoForm} from './components/todoForm';
import { Datetimenow } from './dateAndTime';
import "./App.css"


function App() {
  const todoKey="reactTodo";
  const getLocalStorage = () => {
  const rawTodos = localStorage.getItem(todoKey);
  if (!rawTodos) return [];
  return JSON.parse(rawTodos);
 };

  const[task,setTask] =useState(getLocalStorage);

  const handleFormSubmit=(inputValue)=>{
      const {id , content, checked} = inputValue
      if(!content) return
        //for same value check
        const ifTaskExsist = task.find(
          (currTask) => currTask.content === content
        );
        if(ifTaskExsist) return;
        setTask ((prev)  => [...prev , {id, content,checked}]); 
      }
  //todo set local storage
   localStorage.setItem(todoKey, JSON.stringify(task));

  //date and time
  const handleDelete=(value)=>{
    const updatedTask =task.filter((currTask) => currTask.content != value )
    setTask(updatedTask);
  }
 

//delete all
  const handleDeleteAll =()=>{
    setTask([]);
  }

  const handleCheck =(val) =>{
    const updateTask =task.map((currTask)=>{
      if(currTask.content === val){
        return {...currTask , checked : !currTask.checked}
      }
      else {
        return currTask;
      }
    });
    setTask(updateTask);
  }
   return(
    <>
    <section className="todo-container">
      <header>
        <h1>TODO LIST</h1>
        <Datetimenow />
        </header>
        <TodoForm onAddTodo={handleFormSubmit} /> 
          <section className='unOrdList'>
              <ul>
                {
                  task.map((currTask)=>{
                    return <TodoList
                    key={currTask.id}
                    data={currTask.content}
                    checked ={currTask.checked}
                    onhandleCheck={handleCheck}
                    onhandleDelete={handleDelete}
                    />
                  })
                }
              </ul>
              <div > 
                {task.length>0 &&<button className='clear-btn' onClick={handleDeleteAll}>DeleteAll</button> }
              </div>
          </section>
    </section>
    </>
   )
}

export default App
