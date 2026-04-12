'use client'
import { addToFav } from "@/app/redux/featurse/favSlice";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react"
import { useDispatch } from "react-redux";

export default function Collection ({params}){
        const {id}=use(params)
        const router=useRouter()
        const acssesKey="Pw59IL4IbTpf7WOFTvyLfYsCe6XuUO2iG2o3PuC3gGs";
        const url1=`https://api.unsplash.com//collections/${id}?client_id=${acssesKey}`;
        const url2=`https://api.unsplash.com/collections/${id}/related?client_id=${acssesKey}`;
        const [coll,setColl]=useState({})
        
        useEffect(()=>{
            fetch(url1).then(res=>res.json())
            .then(data=>{setColl(data)})
            .catch(err=>{console.log(err)})
        },[])
        
        const dispatch=useDispatch()
      
    return <div className="collection-page">
        <div className="mmain">made By : 
            <div className="user">
                    <img src={coll?.cover_photo?.user?.profile_image?.large} alt="" />
                     {coll?.user?.name}
                    <a href="" style={{fontWeight:"900"}}>visite</a>
            </div>
            <h1>
                Collection  {coll?.title}
            </h1>
            <div className="photos gal">
                {
                    coll?.preview_photos?.map((item,i)=>{
                        return <div key={i}   className={"img"}>
                            <img onClick={()=>{router.push(`/ImageDital/${item.id}`)}} src={item.urls.full} alt="#red" />
                            <button onClick={()=>{dispatch(addToFav(item))}} className="fav">
                                <span className="material-symbols-rounded">
                                    favorite
                                </span>
                            </button>
                        </div>
                    })
                }
                <div className="img">
                    <a href={coll?.links?.html}>moor...</a>
                </div>
            </div>
        </div>
    </div>
}
