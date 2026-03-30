'use client'

import Link from "next/link";
import { useState } from "react";

export default function Aside() {
    const [hovered, setHovered] = useState(false);
             return <aside onMouseMove={()=>{setHovered(true)}} onMouseLeave={()=>{setHovered(false)}}>
                <Link href={"#"} className={"card "}>
                  A <div className={"titel "+hovered}>title</div>
                </Link>
                <Link href={"#"} className={"card "}>
                  A <div className={"titel "+hovered}>title</div>
                </Link>
                <Link href={"#"} className={"card "}>
                  A <div className={"titel "+hovered}>title</div>
                </Link>
                <Link href={"#"} className={"card "}>
                  A <div className={"titel "+hovered}>title</div>
                </Link>
                <Link href={"#"} className={"card "}>
                  A <div className={"titel "+hovered}>title</div>
                </Link>
              </aside>
}