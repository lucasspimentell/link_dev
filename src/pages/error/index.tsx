import { Link } from "react-router-dom"

export function Error() {
    return(
        <div className="flex flex-col justify-center items-center h-screen pt-5 text-white">
            <h2 className="font-bold text-3xl">404</h2>
            <h1 className="font-medium text-2xl">Esta página não existe</h1>
            <Link to='/' className="text-blue-600 underline">Voltar para home</Link>
        </div>
    )
    
}