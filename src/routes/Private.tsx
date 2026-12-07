import { onAuthStateChanged } from "firebase/auth";
import type { ReactNode } from "react";
import { useEffect, useState } from 'react';
import { Navigate } from "react-router-dom";
import { auth } from "../service/firebaseConect";

interface PrivateProps{
    children:ReactNode
}


export function Private({children}:PrivateProps):any{

    const[loading,setLoading]=useState(true);
    const[signed,setSigned]=useState(false);


    useEffect(()=>{
      const unsub = onAuthStateChanged(auth,(user)=>{

        if (user) {
            console.log(user)

            const useData ={
                id:user?.uid,
                email:user?.email
            }

            localStorage.setItem("@ReactLinks",JSON.stringify(useData));
            
            setLoading(false);
            setSigned(true)

        }else{
            console.log("usuário não logado");
             setLoading(false);
            setSigned(false)
        }

       })

       return ()=>{
        unsub()
       }

    },[])


    if (loading) {
        return <div></div>
    }

    if (!signed) {
        return <Navigate to="/login"/>
    }


    return children
}