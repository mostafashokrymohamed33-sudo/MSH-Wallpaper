'use client'
import {  useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { addToFav } from "./redux/featurse/favSlice";

export default function Home() {
  const acssesKey="Pw59IL4IbTpf7WOFTvyLfYsCe6XuUO2iG2o3PuC3gGs";
  const keywords = [
  "nature",
  "animals",
  "space",
  "cars",
  "anime",
  "city",
  "sea",
  "mountains",
  "abstract",
  "technology",
  "people",
  "food",
  "travel",
  "sky",
  "forest",
  "ocean",
  "sunset",
  "night",
  "architecture",
  "gaming",
  "flowers",
  "desert",
  "winter",
  "minimal"
  ];
  const [wallpapers, setWallpapers] = useState([]);
  const [page,setPage] = useState(1);
  const [search,setSearch]=useState('');
  const [searchinputvalue,setSearchinputvalue]=useState('');
  const [count,setCount]=useState(30);
  const router = useRouter();
  const getWallpapers =()=>{
    if(search==''){
      fetch(`https://api.unsplash.com/photos/random?count=${count}&client_id=${acssesKey}`)
      .then(res=>res.json())
      .then(data=>{setWallpapers(prev=>[...prev,...data]);setPage(prev=>prev+1)})
      .catch(err=>{console.log(err)})
    }else{
      fetch(`https://api.unsplash.com/search/photos?query=${search}&page=${page}&per_page=${count}&client_id=${acssesKey}`)
      .then(res=>res.json())
      .then(data=>{setWallpapers(prev=>[...prev,...data.results]);setPage(prev=>prev+1)})
      .catch(err=>{console.log(err)})
    }
  }
  const refresh=()=>{
    setWallpapers([]);
    setPage(1)
  }
  useEffect(()=>{
    refresh();
    getWallpapers();
  },[search])
  const bagination=() => {
    getWallpapers()
  }
  const HandeDowenlood=async (item) => {
    try {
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
  const fnaddtoFav=(item)=>{
    dispatch(addToFav(item))
  }
  useEffect(()=>{
    if(localStorage.getItem("fav")){
      JSON.parse(localStorage.getItem("fav")).map((item)=>{fnaddtoFav(item)})
    }
  },[dispatch])
  return <>
  <div className="home-page">
    <form onSubmit={(e)=>{e.preventDefault();setSearch(searchinputvalue)}}>
      <input value={searchinputvalue} onChange={(e)=>{setSearchinputvalue(e.target.value)}} type="text" placeholder="search for wallpapers"/>
      <button>
        <span className="material-symbols-rounded">
          search
        </span>
      </button>
    </form>
    <div className="key-words">
      {keywords.map((item,i)=><button  key={i} onClick={()=>(setSearch(item))}>{item}</button>)}
    </div>
    <div className="grid">
      {wallpapers.map((item,i)=>{
        return<div key={i} className="card" >
          <img onClick={() => router.push(`/ImageDital/${item.id}`)} src={item.urls.small} alt={item.alt_description}/>
          <button onClick={()=>{fnaddtoFav(item)}} className="fav">
            <span className="material-symbols-rounded">
                asterisk
            </span>
          </button>
          <button onClick={()=>HandeDowenlood(item)} className="dowenload">
            <span className="material-symbols-rounded">
                download
            </span>
          </button>
      </div>})}
    </div>
    <button className="more-btn" onClick={bagination}>
      more results
    </button>
  </div>
  </>;
}
