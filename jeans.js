let bagItems ;
onLoad()
function onLoad (){
  let bagItemsStr = localStorage.getItem('bagItems')
  bagItems = bagItemsStr ? JSON.parse(bagItemsStr): []
displyaonHomepage()
displayBagIcon()
}
function addtoBag (jeansId){
bagItems.push(jeansId)
localStorage.setItem('bagItems',JSON.stringify(bagItems))
displayBagIcon()
}

function displayBagIcon(){
  let bagItemCount = document.querySelector('.bag-item-count')
  if(bagItems.length>0){
     bagItemCount.style.visibility = 'visible';
  bagItemCount.innerText = bagItems.length
  }
  else{
    bagItemCount.style.visibility = 'hidden';
  }
}
function displyaonHomepage (){
let fContainer = document.querySelector('.parent-c')
if(!fContainer){
  return;
}
let innerHTML = ''
jeanses.forEach(jeans =>{
    innerHTML+= `
     <div class="f-container">
    <h4>Results</h4>
    <p>Check each product page for other buying options. Price and other details may vary based on product size and color.</p>
    <div class="first-div">
        <img src="${jeans.jean_img}" alt="">
        <p>${jeans.product_name}</p>
        <div class="ratings">
          ${jeans.ratings.stars}<i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
           <i class="fa-solid fa-chevron-down"></i>
           (2.3k)
          
        </div>
        <p>${jeans.bought} bought in past months</p>
        <h5 style="font-size: 0.6rem; margin-left: 1rem;">Rupees ${jeans.price} </h5>
        <p style="font-size: 0.5rem;">Delivery </p>
        <h5 style="font-size: 0.5rem;">${jeans.delivery} </h5>
        <button class="div-btn" onclick="addtoBag(${jeans.id})">Add to card</button>
    </div>
     </div>
    `
})
fContainer.innerHTML = innerHTML
}