import { useState } from "react";

export const TodoForm = ({onAddTodo}) =>{
    const[inputValue ,setInputValue] = useState({id:"",content:"" ,checked:""});

    const handleInputChange = (value)=>{
      setInputValue({id:value,content:value ,checked:false}); 
    }
    
    const handleFormSubmit =(e)=>{
      e.preventDefault();
      onAddTodo(inputValue);
      setInputValue({id:"",content:"" ,checked:""});
    }
    return (
        <>
        <section className='form'>
                  <form onSubmit={handleFormSubmit}>
                    <div>
                      <input type="text" autoComplete='off' onChange={(event)=>handleInputChange(event.target.value)} value={inputValue.content}/>
                    </div>
                    <div>
                      <button type='submit' className='todo-btn'> Add Task</button>
                    </div>
                  </form>
                </section> 
        </>
    )

}