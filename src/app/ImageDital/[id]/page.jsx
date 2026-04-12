'use client'

import { addToFav } from "@/app/redux/featurse/favSlice";
import Link from "next/link";
import { use,useEffect,useState } from "react"
import { useDispatch } from "react-redux";

export default function ImageDital({params}) {
    const {id}=use(params)
    const acssesKey="Pw59IL4IbTpf7WOFTvyLfYsCe6XuUO2iG2o3PuC3gGs";
    const count=6;
    const [wallpaper,setWallpaper]=useState({});
    const [relatedSearch,setRelatedSaerch]=useState([]);
    function getralatedSearch(keyword){
        console.log(keyword+"------")
        fetch(`https://api.unsplash.com/search/photos?query=${keyword}&per_page=${count}&client_id=${acssesKey}`).then(res=>res.json())
        .then(res=>{setRelatedSaerch(res.results);console.log(res)})
        .catch(er=>console.error(er))
    }
    useEffect(()=>{
        fetch(`https://api.unsplash.com/photos/${id}?client_id=${acssesKey}`).then(res=>res.json())
        .then(data=>{
            setWallpaper(data);
            const tage=data.tags[Math.floor(Math.random()*(data.tags.length-1))].title
            getralatedSearch(tage);
            document.getElementsByClassName('back')[0].style.backgroundImage=`url(${data?.urls?.small})`})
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
    const dispatch=useDispatch()
    return <div className="wallpaper-page">
        <div className="mainn">
            <img alt={wallpaper.alt_description} style={{backgroundColor:wallpaper?.color}}  src={wallpaper?.urls?.small}/>
            <h1>{wallpaper?.alt_description}</h1>
            <div className="info">
                <div>
                    <span className="material-symbols-rounded">
                        download
                    </span> {wallpaper?.downloads}
                </div>
                <div onClick={()=>{if(wallpaper.id){dispatch(addToFav(wallpaper))}}} style={{cursor:"pointer"}}>
                    <span className="material-symbols-rounded">
                        favorite
                    </span> {wallpaper?.likes}
                </div>
            </div>
            <div className="related">
                {
                    wallpaper?.related_collections?.results?.map((item,i)=>{
                       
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
            <h1 style={{textAlign:"center"}}>
                related images
            </h1>
            <div className="related-search">
                {
                    relatedSearch.map((item,i)=>{
                        return <Link href={`/ImageDital/${item.id}`} key={i} style={{backgroundImage:`url(${item.urls.regular})`}} className="card">

                        </Link>
                    })
                }
            </div>
        </div>
        <div className="side">
            <div className="dowenload div glass-shadow"  onClick={HandeDowenlood}>
                <span className="material-symbols-rounded">
                     download
                </span>
            </div>
            <div className="user div">
                <h1>Made by</h1>
                <div className="card">
                    {wallpaper?.user?.name}
                    <div className="image" style={{backgroundImage:`url(${wallpaper?.user?.profile_image?.medium})`}}></div>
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
                        return <span key={i} >{i}{item?.title}</span>
                    })
                }
            </div>
        </div>
    </div>
}


