const myImage=document.querySelector("img");
let myHeading=document.querySelector("h1");
let myButton=document.querySelector("#user");
const state=document.querySelector("button");
const body=document.querySelector("body");
state.onclick=()=>{
    const mySrc=myImage.getAttribute("src");

    if(mySrc==="images/bulboff.jpg"){
        myImage.setAttribute("src","images/bulbon.jpeg");
        state.innerText="Turn off"; 
        body.style.backgroundColor="yellow"; 

    }
    else{
        myImage.setAttribute("src","images/bulboff.jpg");
        state.innerText="Turn on"; 
        body.style.backgroundColor="black"; 
        body.style.color="white"; 
    }
};

function setUsername(){
const myName  =  prompt("Enter username");
if(!myName){
    setUsername();
}
else{
localStorage.setItem("name" ,myName);
myHeading.textContent=`Mozilla is cool ,${myName} `
}
}

if(!localStorage.getItem("name")){
    setUsername();
}
else{
    const storedName=localStorage.getItem("name");
    myHeading.textContent=`Mozilla is cool ,${storedName} `;
}

myButton.onclick=()=>{
    setUsername();
};