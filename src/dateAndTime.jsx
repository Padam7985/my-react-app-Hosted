import { useEffect ,useState} from "react";

export const  Datetimenow = () =>{
     const[dateTime , setdateTime] = useState("");
      useEffect(()=>{
          const interval=setInterval(()=>{
          const now =new Date();
          const formatteDate = now.toLocaleDateString();
          const formatTime=now.toLocaleTimeString();
          setdateTime(`${formatteDate}-${formatTime}`)
        },1000)
    
        return()=>clearInterval(interval);
    
      },[])
      return <h2 className='date-time'>{dateTime}</h2>
}