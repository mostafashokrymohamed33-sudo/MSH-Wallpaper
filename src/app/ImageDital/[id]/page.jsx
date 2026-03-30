'use client'

import { use } from "react"

export default function ImageDital({params}) {
    const {id}=use(params)

    return <div>wallPaper{id}</div>
}