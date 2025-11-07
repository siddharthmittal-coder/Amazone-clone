window.addEventListener('DOMContentLoaded', () =>{
  const signIn = document.querySelector('.nav-signin')
  const hover = document.querySelector('.hover-btn')
  signIn.addEventListener("mouseover",function(){
    hover.style.display = 'block';
  });
  signIn.addEventListener("mouseout",function(){
    hover.style.display = 'none';
  });
const slides = document.querySelector('.slides')
const images = document.querySelector('.slides img')
// const total = slides.children.length
let index = 0

// slides.style.width = `${images.length*100}%`
document.getElementById('next').addEventListener('click', () =>{
  index = index+1
  if(index>= images.length)
    index = 0;
      console.log(index)
  slides.style.transform = `translateX(-${index*100}%)`
 
})
document.getElementById('prev').addEventListener('click', () =>{
  index = index-1
  if(index < 0)
    index = images.length-1
  console.log(index)
  slides.style.transform = `translateX(-${index*100}%)`
  
});
});
let btn = document.querySelector('.btn');
btn. addEventListener("click",function(){
    // e.preventDefault()

let email = document.querySelector('.logo-t').value.trim();
let password = document.querySelector('.logo-f').value.trim();
if(email === "" || password === ""){
    alert("please fill this information without fill information not form sumbit");
}
else{
    window.location.href = "index.html"
}
 });
 let innerHTML = ''
 items.forEach(item =>{
  innerHTML += `
  
  <div  class="first-container">
  <h2 style="font-size: 0.7rem; text-align: center;margin-top: 0.5rem;">${item.item_top}</h2>
    <div class="first">
       <div class="one">
       <a href="jeans.html">
       <img style="height: 100%; width: 100%;" src="${item.one.one_img}" alt="Jeans">
       </a>
       </div>
       
       <div class="two">
        <img style="height: 100%; width: 100%;" src="${item.two.two_img}" alt="Tops">
       </div>
    </div>
    <div class="text">
        <div class="text1">
            <p style="font-size: 0.4rem;">${item.one.one_text}</p>
        </div>
        <div class="text2">
            <p style="font-size: 0.4rem;">${item.two.two_text}</p>
        </div>
    </div>
    <div class="second">
    <div class="third">
  <img style="height: 100%; width: 100%;" src="${item.three.three_img}" alt="Shoes">
  
    </div>
    <div class="fourth">
    <img style="height: 100%; width: 100%;" src="${item.four.four_img}" alt="Dress">
    
    </div>
    </div>
    <div class="text">
        <div class="text1">
            <p style="font-size: 0.4rem;">${item.three.three_text}</p>
        </div>
        <div class="text2">
            <p style="font-size: 0.4rem;">${item.four.four_text}</p>
        </div>
    </div>
    <p class="deals" >See all Deals</p>
    </div>
    
    `
 })
  let itemsContainer = document.querySelector('.p-container');
  itemsContainer.innerHTML = innerHTML