fetch("https://api.aladhan.com/v1/timingsByCity?city=Sanaa&country=Yemen&method=4").then(response=>response.json())
.then((response)=>{
  const AR_Mawq={Asr: "العصر", 
Dhuhr: "الظهر", 
Fajr: "الفجر", 
Firstthird: "الثلت الأول "
, Imsak: "الامساك"
, Isha: "العشاء", 
Lastthird: "الثلث الأخير "
, Maghrib: "المغرب", 
Midnight:"نص الليل ", 
Sunrise: "الشروق", 
Sunset:"الغروب"
  };

const header=document.querySelector(".header");
const resdate =response.data.date;
header.innerHTML+=`
    <div>
      <h2>صنعاء</h2>
     <h5>${resdate.hijri.year} السنة </h5>
     
 <h5>${resdate.hijri.month.ar} </h5> <h5>${resdate.hijri.day} </h5>  
 <h6> ${resdate.hijri.month.days} عدد الايام </h6>
<h5> ${resdate.hijri.weekday.ar} </h5><h5> ${resdate.hijri.date}</h5> </div>

`;
console.log(resdate.hijri.month.ar);
 const res=response.data.timings;
 
 let container=document.querySelector(".container");
 container.innerHTML='';
  for(const key in res){
    //res[key]
    if (key in AR_Mawq){
      //console.log(res[key],AR_Mawq[key]);
      container.innerHTML+=`
         <div class="card">
      <h3>${AR_Mawq[key]}</h3>
      <h4>${res[key]}</h4>
    </div>
      `;
       

    }
  
  }
  
})
.catch((error)=>console.log(error)) 



