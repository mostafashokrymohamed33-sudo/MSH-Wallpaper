'use client'
import Link from "next/link";
import { useSelector } from "react-redux";

export default function Nav (){
    const favItems=useSelector(state=>state.fav)
    console.log("redux")
    console.log(favItems)
    return <nav className="Nav">
        <Link href="/" className="logo">Logo.com</Link>
        <div>
            
        <a href="">favorites</a>
        <a href="">contact</a>
        </div>
    </nav>
}