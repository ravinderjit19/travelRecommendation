function search(){
fetch("./travel-recommendation.json")
.then(response=>response.json())
.then(data=>{
const keyword=document.getElementById("searchi").value.toLowerCase();
if(keyword==="beach"||keyword==="beaches"){
    displayresults(data.beaches);
}
else if(keyword==="temple"||keyword==="temples"){
    displayresults(data.temples);
}
else if (keyword==="australia"||keyword==="japan"||keyword=="brazil"){
    const country=data.countries.find(c=>c.name.toLowerCase()===keyword);
    if(country){displayresults(country.cities);}
}
else if(keyword==="country"||keyword==="countries"){
    let allcities=[];
    data.countries.forEach(country=>{
        allcities=allcities.concat(country.cities);
    });
    displayresults(allcities);
}
else{
    results=document.getElementById("results");
    results.innerHTML="Invalid search. Try searching beaches, temples and countries.";
}
})
.catch(error=>{console.log(error);});
};



function displayresults(recommendations){
    results=document.getElementById("results");
    results.innerHTML="";
    recommendations.forEach(item=>{
        card=document.createElement("div");
        card.classList.add("card");
        results.appendChild(card);
        
        img=document.createElement("img");
        img.src=item.imageUrl;
        card.appendChild(img);

        names=document.createElement("h1");
        names.textContent=item.name;
        card.appendChild(names);

        description=document.createElement("p");
        description.textContent=item.description;
        card.appendChild(description);

    })
}

function clearr(){
    document.getElementById("searchi").value="";
    results=document.getElementById("results");
    results.innerHTML="";
}