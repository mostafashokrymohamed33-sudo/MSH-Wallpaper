'use client'

import Link from "next/link";
import { use,useEffect,useState } from "react"

export default function ImageDital({params}) {
    const {id}=use(params)
    const acssesKey="Pw59IL4IbTpf7WOFTvyLfYsCe6XuUO2iG2o3PuC3gGs";
    const count=20;
    const [wallpaper,setWallpaper]=useState({})
    
        useEffect(()=>{
            fetch(`https://api.unsplash.com/photos/${id}?client_id=${acssesKey}`).then(res=>res.json())
            .then(data=>{console.log(JSON.stringify(data));setWallpaper(data)})
            .catch(err=>{console.log(err)})
        },[])
     const HandeDowenlood=async () => {
        if(!wallpaper.links) return
        const item=wallpaper
        try {
        // الخطوة 1: تتبع التحميل (إلزامي من Unsplash) والحصول على الرابط الحقيقي
        const res = await fetch(`${item.links.download_location}&client_id=${acssesKey}`);
        const data = await res.json();
        const realDownloadUrl = data.url; // الرابط الحقيقي للصورة موجود هنا

        // الخطوة 2: جلب الصورة كـ Blob لتحويلها لملف قابل للتحميل
        const imageRes = await fetch(realDownloadUrl);
        const blob = await imageRes.blob();
        
        // الخطوة 3: إنشاء رابط وهمي للتحميل
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ZaDesign-${item.id}.jpg`;
        document.body.appendChild(a);
        a.click();
        
        // تنظيف الذاكرة
        a.remove();
        window.URL.revokeObjectURL(url);
        } catch (err) {
        console.error("Download Error:", err);
        // الحل الاحتياطي لو الـ Blob فشل (CORS)
        window.open(item.links.download + "?force=true", "_blank");
        }
    }
    console.log(wallpaper)
    return <div className="wallpaper-page">
        <div className="mainn">
            <img alt={wallpaper.alt_description} style={{backgroundColor:wallpaper?.color}}  src={wallpaper?.urls?.full}/>
            <h1>{wallpaper?.alt_description}</h1>
            <div className="info">
                <div>
                    <span className="material-symbols-rounded">
                        download
                    </span> {wallpaper?.downloads}
                </div>
                <div>
                    <span className="material-symbols-rounded">
                        favorite
                    </span> {wallpaper?.likes}
                </div>
            </div>
            <div className="related">
                {
                    wallpaper?.related_collections?.results?.map((item,i)=>{
                        related_collections.results[0].preview_photos
                       
                        return <Link href={`../collectionDital/${item.id}`}  key={i} className="card">
                            <div className="bback"></div>
                            {
                                item.preview_photos.map((item,i)=>{
                                    return <div key={i} style={{backgroundImage:`url(${item.urls.small})`}} className={"img "+(i==0)}></div>
                                })
                            }
                            <div className="title">{item.title}</div>
                        </Link>
                    })
                }
            </div>
        </div>
        <div className="side">
            <div className="user div">
                <h1>Made by</h1>
                <div className="card">
                    <div>
                        <div className="name">{wallpaper?.user?.name}</div>
                        <div className="">{wallpaper?.user?.username}</div>
                    </div>
                    <div className="image"></div>
                </div>
            </div>
            <div className="tools div">
                <h1>camera</h1>
                {
                   wallpaper?.exif &&(Object.entries(wallpaper?.exif)?.map(([Key,value],i)=>{
                            if(!value)return
                        return <div key={i} className="card">
                            <div className="key ">{Key}</div><div className="value ">{value}</div>
                        </div>
                    }))
                }
            </div>
            <div className="key-words div">
                <h1>Key Words</h1>
                {
                    wallpaper?.tags?.map((item,i)=>{
                        return <span key={i} >{item?.title}</span>
                    })
                }
            </div>
            <div className="dowenload div glass-shadow"  onClick={HandeDowenlood}>
                <span class="material-symbols-rounded">
                     download
                </span>
            </div>
        </div>
    </div>
}




        // useEffect(()=>{
        //     fetch(`https://api.unsplash.com/photos/${id}?client_id=${acssesKey}`).then(res=>res.json())
        //     .then(data=>{console.log(JSON.stringify(data));setWallpaper(data)})
        //     .catch(err=>{console.log(err)})
        // },[])