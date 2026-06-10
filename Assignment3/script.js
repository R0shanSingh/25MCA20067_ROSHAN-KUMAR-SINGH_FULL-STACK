let res;
async function loadData(){
    let data  = await fetch("https://fakestoreapi.com/products");
    res = await data.json();
    console.log(res);
    document.querySelector(".loader").style.display = "none";
    loadContent();
}
loadData();
    
let itemBox = document.querySelector(".items");
let msg = document.querySelector(".no-item"); 
function loadContent(category = "",search = ""){
    itemBox.innerHTML ='';
    res.filter((el,i)=>{
        return category == ""? true : el.category==category;
    }).filter((el,i)=>{
        let title = el.title.toLowerCase(); 
        return search == ""? true : title.includes(search.toLowerCase());
    }).map((el,i)=>{
        let item = document.createElement("div");
        let imgBox = document.createElement("div");
        item.classList.add("card");
        imgBox.classList.add("img-box");
        let img = document.createElement("img");
        img.setAttribute("src", el.image);
        item.appendChild(imgBox).appendChild(img);
        let desc = document.createElement('div');
        desc.classList.add("info");
        desc.innerHTML = `<h3>${el.title}</h3><p>Category: ${el.category}</p><p>&#8377; ${el.price}</p><p>Rating: ${el.rating.rate}</p>`;
        item.appendChild(desc);
        itemBox.appendChild(item);
    });
    if(itemBox.innerHTML==''){
        msg.style.display = "flex";
        document.getElementById("search-input").value = "";
    }
    else{
        msg.style.display = "none"
        document.getElementById("search-input").value = "";
    }
}

let dropDown = document.getElementById("drop-down");
function handleChange(){
    loadContent(dropDown.value);
}

let Search = document.getElementById("search-input");
function handleSearch(){
    console.log(Search.value);
    loadContent("",Search.value);
}
