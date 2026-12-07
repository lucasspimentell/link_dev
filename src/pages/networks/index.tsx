
import { useEffect, useState } from 'react';
import { Header } from '../../components/header';
import { Input } from '../../components/input';

//conexão com o banco
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { banco } from '../../service/firebaseConect';



export function Networks() {
    const [facebook, setFacebook] = useState("");
    const [instagram, setInstagram] = useState("");
    const [youtube, setYoutube] = useState("");


    useEffect(() => {
        function loadLinks() {
            const docRef = doc(banco,"social","url")
            getDoc(docRef)
            .then((snapshot)=>{
                if(snapshot.data()!== undefined){
                    setFacebook(snapshot.data()?.facebook)// ? para caso venha vazio
                    setInstagram(snapshot.data()?.instagram)
                    setYoutube(snapshot.data()?.youtube)
                }

                console.log(snapshot)
            })
        }

        loadLinks()
    }, []);



    function handlerRegister() {
        setDoc(doc(banco, "social", "url"), {
            facebook: facebook,
            instagram: instagram,
            youtube: youtube
        })
            .then(() => {
                console.log("CADASTRADO COM SUCESSO!")
            })
            .catch((error) => {
                console.log("ERRO AO CADASTRAR" + error)
            })
    }




    return (
        <div className='flex flex-col items-center min-h-screen pb-7 px-2'>
            <Header />
            <h1 className='text-white font-medium text-2xl m-8 mb-4'>Minhas redes socias</h1>

            <form className='flex flex-col w-full max-w-xl' onSubmit={(e) => {
                e.preventDefault();
                handlerRegister();
            }}>
                <label className='font-medium text-white mt-3 mb-3'>Link do facebook</label>
                <Input type='url' placeholder='Digite a url aqui ...' value={facebook} onChange={(e) => setFacebook(e.target.value)} />

                <label className='font-medium text-white mt-3 mb-3'>Link do instagram</label>
                <Input type='url' placeholder='Digite a url aqui ...' value={instagram} onChange={(e) => setInstagram(e.target.value)} />

                <label className='font-medium text-white mt-3 mb-3'>Link do youtube</label>
                <Input type='url' placeholder='Digite a url aqui ...' value={youtube} onChange={(e) =>
                    setYoutube(e.target.value)} />


                <button className='text-white bg-blue-600 rounded p-1 cursor-pointer'>Salvar links</button>
            </form>
        </div>
    )

}