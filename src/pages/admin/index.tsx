import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from "react";
import { FiTrash } from 'react-icons/fi';
import { Header } from '../../components/header';
import { Input } from '../../components/input';
import { banco } from '../../service/firebaseConect';



export function Admin() {

    interface LinkProps{
        id:string;
        name:string;
        url:string;
        color:string;
        bg:string;
    }

    const[nameInput,setNameInput]=useState("");
    const[urlInput,setUrlInput]=useState("");

    const[textColor,setTextColor]=useState("#f1f1f1");
    const[background,setBackground]=useState("#363a36");

    const [links,setLinks]=useState<LinkProps[]>([]);


    useEffect(()=>{

        const linksRef = collection(banco,"links");

        //para busca personalisada
        const queryRef = query(linksRef,orderBy("create","asc"))

        const unsub = onSnapshot(queryRef, (snapshot)=>{
            let lista = [] as LinkProps[];

            snapshot.forEach((doc)=>{

                lista.push({
                    id: doc.id,
                    name: doc.data().name,
                    url: doc.data().url,
                    color: doc.data().color,
                    bg: doc.data().bg
                })

            })

            setLinks(lista)

        })

        //onUnmount é usando para quando eu quero encerrar o olheiro tipo o onSnapshot() quando sair da pagina admin
        return ()=>{
            console.log("Saiu da apgina admin")
            unsub()

        }

    },[])






    /* cadastrando no banco de dados */
    function handlerRegister(){
        
        if (nameInput === "" || urlInput === "") {
            alert("Preencha todos os campos")
            return;
        }

        //addDoc é uma promisse por isso temos acesso ao .then
        addDoc(collection(banco,"links"),{
            name:nameInput,
            url:urlInput,
            color:textColor,
            bg:background,
            create:new Date()/* criar a data de quando foi criado */
        })
        .then(()=>{
            console.log("CADASTRADO COM SUCESSO")
            setNameInput("")
            setUrlInput("")
        })
        .catch((error)=>{
            console.log("ERRO AO CADASTRAR :"+error)
        })



    }

    //função para deletar o link do banco de dados
    async function handlerDeleteLink(id:string) {
        const docRef = doc(banco,"links",id)
        await deleteDoc(docRef)
    }


    return(
        <div className='flex flex-col items-center pb-7 px-2 min-h-screen'>
            <Header/>

            <form className='flex flex-col w-full max-w-xl mt-5 mb-3'
            
            onSubmit={(e)=>{
                e.preventDefault();
                handlerRegister();
            }}
            
            >
                <label className='text-white mt-3 mb-2 font-medium'>Nome do Link</label>
                <Input placeholder='Digite o nome link aqui...' value={nameInput} onChange={(e)=>setNameInput(e.target.value)}/>

                 <label className='text-white mt-3 mb-2 font-medium'>Url do Link</label>
                <Input type="url" placeholder='Digite a url ...' value={urlInput} onChange={(e)=>setUrlInput(e.target.value)}/>

                <section className="flex items-center justify-around my-4">
                    <div className="flex gap-2">
                        <label className='text-white  font-medium'>Fundo do link</label>
                        <input type="color" value={background} onChange={(e)=>setBackground(e.target.value)}/>
                    </div>
                    <div className="flex gap-2">
                        <label className='text-white  font-medium'>Cor do link</label>
                        <input type="color" value={textColor} onChange={(e)=>setTextColor(e.target.value)}/>
                    </div>
                </section>

                     {nameInput != "" ?<div className="
                     flex flex-col items-center justify-start p-2
                     border border-gray-500 rounded-md mt-5">
                        <label className='text-white  font-medium mb-4'>Veja como está ficando</label>
                        <article className="flex flex-col w-11/12 max-w-lg items-center justify-between rounded" style={{background:background}}>
                            <p style={{marginTop:8,marginBlock:8,color:textColor}}>{nameInput}</p>
                        </article>

                     </div>:"" }

                     <button type="submit" className="bg-blue-600 w-full mt-5 p-1.5 text-white cursor-pointer rounded-md font-medium" >Cadastrar</button>

            </form>

            <h2 className="text-white font-medium mt-5 text-xl">Meus Links</h2>

            {links.map((item)=>(
                <article key={item.id} className="flex  items-center justify-between w-11/12 max-w-lg rounded p-2 select-none mt-3.5" style={{background:item.bg,color:item.color}}>

                <p className="text-white ">{item.name}</p>
                <div>
                    <button className="border border-dashed p-0.5 rounded"
                    onClick={()=> handlerDeleteLink(item.id)}
                    >
                        <FiTrash size={19} color="#fff" className="cursor-pointer"/>
                    </button>
                </div>
            </article>
            ))}
            
        </div>
    )
    
}