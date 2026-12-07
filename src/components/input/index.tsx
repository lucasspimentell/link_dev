import type { InputHTMLAttributes } from "react";







 
interface inputProps extends InputHTMLAttributes<HTMLInputElement>{
    
} 

export function Input(props:inputProps){
    return(
        <input  
        className="bg-white rounded-md outline-none border-0 p-1.5 mb-3"
        
        {...props}
        
        />
    )
}