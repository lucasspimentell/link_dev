import { Link, useNavigate } from "react-router-dom"

import { useState } from "react"
import { Input } from "../../components/input"

//importando conexão com fireBase para autenticação
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../service/firebaseConect'



export function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handlerSubmit() {

        if (email === "" || password === "") {
            alert("Preencha todos os campos! ")
        }


        signInWithEmailAndPassword(auth, email, password)

            .then(() => {
                navigate("/admin",{replace:true})
                console.log("Usuário logado!")
            })
            .catch((error) => {

                console.log(`ERRO AO FAZER LOGIN:  ${error}`)
            })

        }

        return (
            <div className="flex flex-col w-full h-screen justify-center items-center">
                <h1>
                    <Link to="/">
                        <h1 className="mt-11 mb-7 text-white font-bold text-5xl">Dev
                            <span className="bg-linear-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">Link</span></h1>
                    </Link>
                </h1>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    handlerSubmit();
                }}

                    className="flex flex-col w-full px-2.5 max-w-lg">

                    <Input
                        type="email"
                        placeholder=" Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <Input
                        type="password"
                        placeholder=" senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" className="h-9 bg-blue-600  rounded-md text-white font-bold text-lg border-none cursor-pointer" >Acessar</button>
                </form>

            </div>
        )

    }