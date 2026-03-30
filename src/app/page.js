'use client'
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const acssesKey="Pw59IL4IbTpf7WOFTvyLfYsCe6XuUO2iG2o3PuC3gGs";
  const [wallpapers, setWallpapers] = useState([]);
  const [page,setPage] = useState(1);
  const [randomMood,setRandomeMood]=useState(true)
  const router = useRouter();
  const obsRef = useRef(null);
  const getWallpapers =()=>{
    fetch(`https://api.unsplash.com/photos/random?count=60&client_id=${acssesKey}`)
    .then(res=>res.json())
    .then(data=>setWallpapers(prev=>[...prev,...data]))
    .catch(err=>{console.log(err)})
  }
  const HandeDowenlood=async (item) => {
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
  useEffect (()=>{
    const observer = new IntersectionObserver((entries)=>{
      if(entries[0].isIntersecting){
        getWallpapers()
      }
    });
    if(obsRef.current){
      observer.observe(obsRef.current)
    }
    return()=>{
      if(obsRef.current){
        observer.unobserve(obsRef.current)}
      }
  },[])
  return <>
  <div className="home-page">
    <form>
      <input type="text" placeholder="search for wallpapers"/>
      <button>search</button>
    </form>
    <div className="key-words">
      <button>nature</button>
      <button>animals</button>
      <button>space</button>
      <button>cars</button>
      <button>anime</button>
      <button>city</button>
      <button>sea</button>
      <button>mountains</button>
      <button>abstract</button>
      <button>technology</button>
      <button>people</button>
      <button>food</button>
    </div>
    <div className="grid">
      {wallpapers.map((item,i)=>{
        return<div key={i} className="card" >
          <img onClick={() => router.push(`/ImageDital/${item.id}`)}src={item.urls.small} alt={item.alt_description}/>
          <button className="fav">
            <span >★</span>
          </button>
          <button onClick={()=>HandeDowenlood(item)} className="dowenload">
            <span >↓</span>
          </button>
      </div>})}
    </div>
    <div ref={obsRef} className="obs">
    </div>
  </div>
  </>;
}
