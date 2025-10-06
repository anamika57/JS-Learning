let buttonA=document.querySelector("#buttonA");
let heading=document.querySelector("h1");
// let count=1;
// buttonA.onclick=()=>{
//     buttonA.textContent="Try Again!";
//     heading.textContent=`${count} click`;
//     count+=1;
// }
// }
const select=document.querySelector("select");
const html=document.querySelector("html");

function update(bgcolor ,color){
html.style.backgroundColor= bgcolor;
html.style.color=color;
}

select.addEventListener("change",()=>
select.value==="black"?update("black" ,"white"):update("white","black"),
);
let veiwBtn=document.querySelector("#viewBtn");
let reciepe=document.querySelector("#reciepe");

function display(){
    if(reciepe.style.display==="none"){
        reciepe.style.display="block";
        veiwBtn.textContent="Hide";
    }
    else {
        reciepe.style.display="none";
        veiwBtn.textContent="View Reciepe";
    }
}
veiwBtn.onclick=()=>{
    display();


}
let myReview=document.querySelector("#review");
let like=document.querySelector("#like");

let count=parseInt(localStorage.getItem("like")) || 1;

 myReview.onclick=()=>{
review();
 }

function review(){
     const reviewText=prompt("Enter Review");
     if(reviewText){
      const reviewElement =document.createElement("p");
      reviewElement.textContent=reviewText;
      
      document.querySelector("#reviewsContainer").appendChild(reviewElement);
     }
  

}

like.onclick=()=>{
  updatelike();
 }
function updatelike(){
  const likeElement =document.createElement("p");
likeElement.textContent=count;
count+=1;
  localStorage.setItem("like",count);
  document.querySelector("#likesContainer").appendChild(likeElement);


}

document.addEventListener("DOMContentLoaded", () => {
  const savedLikeCount = localStorage.getItem("like");
  if (savedLikeCount) {
    count = parseInt(savedLikeCount);
  }
  const likeElement = document.createElement("p");
  likeElement.textContent = count;
  // Append the like count to a specific container
  document.querySelector("#likesContainer").appendChild(likeElement);
});