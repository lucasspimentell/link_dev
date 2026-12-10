import { collection, doc, getDoc, getDocs, orderBy, query } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'
import { Social } from '../../components/social'
import { banco } from '../../service/firebaseConect'

 interface LinkProps{
        id:string;
        name:string;
        url:string;
        color:string;
        bg:string;
    }

interface SocialLinksProps{
    facebook:string;
    youtube:string;
    instagram:string;
}



export function Home() {

    const[links,setLinks]=useState<LinkProps[]>([]);
    const[socialLinks,setSocialLinks]=useState<SocialLinksProps>();

    useEffect(()=>{

        function loadLinks() {
            const linksRef = collection(banco,"links")
            const queryRef = query(linksRef,orderBy("create","asc"))

            getDocs(queryRef)
            .then((snapshot)=>{
                let lista =[] as LinkProps[];
                snapshot.forEach((doc)=>{
                    lista.push({
                        id: doc.id,
                        name: doc.data().name,
                        url: doc.data().url,
                        bg: doc.data().bg,
                        color: doc.data().color
                        
                    })
                })

                console.log(lista)

                setLinks(lista)
            })
        }
        loadLinks()
    },[])


    useEffect(()=>{
     function loadSocialLinks() {
           const docRef = doc(banco,"social","url")
        getDoc(docRef)
.then((snapshot)=>{
    if (snapshot.data() !== undefined) {

        setSocialLinks({
            facebook:snapshot.data()?.facebook,
            youtube:snapshot.data()?.youtube,
            instagram:snapshot.data()?.instagram
        })
        
    }
})
     }
     loadSocialLinks()
    },[])




    return(
        <div className="flex flex-col w-full p-4 items-center justify-center">
            

            <h1 className="text-white text-3xl font-bold mt-20 md:text-4xl" >Home</h1>

            <span className="text-gray-50 mb-5 mt-3">Veja meus links 👇</span>

            <main className="flex flex-col w-11/12 max-w-xl text-center">
               {links.map((item)=>(
                 <section key={item.id} className="bg-white mb-4 py-2 rounded-lg select-none transition-transform hover:scale-105 cursor-pointer"
                 style={{
                    backgroundColor:item.bg
                 }}
                 >
                <a href={item.url} target='_blank' className="text-base md:text-lg"
                style={{color:item.color}}
                >
                    <p>{item.name}</p>
                </a>
            </section>
               ))}
           

            {socialLinks && Object.keys(socialLinks).length > 0 && (
                <footer className="flex justify-center gap-3 my-4">

                <Social url={socialLinks.youtube}>
                    <FaYoutube size={35} color='#FFF' />
                </Social>
                <Social url={socialLinks.facebook}>
                    <FaFacebook size={35} color='#FFF' />
                </Social>
                <Social url={socialLinks.instagram}>
                    <FaInstagram size={35} color='#FFF' />
                </Social>

            </footer>
            )}

            </main>
        </div>
    )
    
}