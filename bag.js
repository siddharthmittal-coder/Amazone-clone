
let bagItemsObject ;
onLoad()
function onLoad(){
    loadBagItemsObject();
    displayBagItems();
    displayBagSummary();
}
 function loadBagItemsObject(){
 bagItemsObject = bagItems.map(jeansId=>{
    for(let i = 0;i<jeanses.length;i++){
        if(jeansId== jeanses[i].id){
            return jeanses[i]
        }
    }
});
console.log(bagItemsObject)
}
function displayBagItems(){
    
    let containerElement = document.querySelector('.sidhu');
   let innerHTML = ''
   bagItemsObject.forEach(bagItems => {
    innerHTML += generateHtml(bagItems)
   }); 
    containerElement.innerHTML = innerHTML
}
function removeFromBag(jeansId){
 bagItems =  bagItems.filter(bagItemId => bagItemId!=jeansId);
 localStorage.setItem('bagItems',JSON.stringify(bagItems))
 loadBagItemsObject();
 displayBagIcon();
 displayBagItems();
 displayBagSummary();
}
function generateHtml(jeans){
  return  ` 
    
    <div class="anshu"><img src="${jeans.jean_img}" alt=""></div>
    <div class="anshika">
        <p>${jeans.company_name}</p>
        <p>${jeans.product_name}</p>
        <h5>${jeans.price}</h5>
        <p>Delivery${jeans.delivery}</p>

    </div>
    <div 
    onclick="removeFromBag(${jeans.id})"
    class = "cross">
    <i class="fa-solid fa-xmark"></i>
    </div>
    
    `
}
function displayBagSummary(){
    let bagSummary = document.querySelector('.se-container');
    let totalItem = bagItemsObject.length;
    let totalMRP = 0;
    let totalDiscount = 0;
    let finalPayment = 0;
    bagItemsObject.forEach(bagItem => {
        totalMRP += bagItem.price
        totalDiscount += bagItem.price-bagItem.current_price
    })
    finalPayment = totalMRP - totalDiscount +99
    bagSummary.innerHTML = `<p>price Detaild (${totalItem} Items)</p>
    <div class="se-text">
        <p>Total mrp ------- Rs ${totalMRP}</p>
        <p>Discount on mrp-------- Rs ${totalDiscount}</p>
        <p>Comercial fee------Rs 99</p>    
  </div>
  <h5>Total AmountRs------${finalPayment}</h5>
  <button class="se-btn">Place order</button>` 
}