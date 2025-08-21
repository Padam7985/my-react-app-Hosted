import { MdDelete } from "react-icons/md";
import { TiTick } from "react-icons/ti";
export const TodoList =({ data , onhandleDelete,checked,onhandleCheck})=>{
    const handleDelete =(value)=>{
        onhandleDelete(value);
    } 
    const handleCheck =(value) =>{
        onhandleCheck(value)
    }
    
    return (
        <>
         <li className='todo-item'>
        <span style={{textDecoration:checked ?"line-through":"none"}}>{data}</span> 
        <button className='check-btn' onClick={()=>handleCheck(data)}> <TiTick /> </button>
        <button className='delete-btn' onClick={()=>handleDelete(data)}><MdDelete /></button>
        </li>
        </>
    );
}