'use client'

import { useState } from "react"

export default function Fav() {
    const [active,setActive]=useState(false)
    return <div onClick={()=>(setActive(prev=>!prev))} className={"favorite-wallpapers "+(active ? 'true' : '')}></div>
}