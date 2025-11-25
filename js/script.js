 //localStorage.setItem("username" , "adel")
// localStorage.setItem("password" , "123456")

 //? بخزن وبعرض
//console.log(localStorage.getItem("username") , localStorage.getItem("password"))

  //localStorage.removeItem("username") //? بيمسح عنصر واحد

// localStorage.clear()//? بيمسح كل حاجه 



//* /////////////////////////////////..................Start............//////////////////////


// //////////////////////////////////////////////////////////////////////////////////////////
var home = document.getElementById("out")
let allProducts = document.querySelector(".products")
let products = [
    {
        id: 1,
        title : "cup coffee",
        dis : "An elegant coffee cup with a simple and practical design, crafted with high-quality materials to ensure a comfortable drinking experience. It features an attractive color and excellent heat retention, making it ideal for daily use or office settings.",
        price : "Price:80$",
        imageUrl : "images/photo-1533776992670-a72f4c28235e.avif"
    },
    {
        id: 2,
        title : "Black coffee mag",
        dis : "A sleek black coffee mug designed with a modern and minimalist look. Crafted from durable material, it offers a comfortable grip and excellent heat retention. Its matte black finish adds a touch of elegance, making it perfect for home, office, or gifting.",
        price : "Price:150$",
        imageUrl : "images/photo-1630783098843-956335ee5275.avif"
    },
    {
        id: 3,
        title : "coffee",
        dis : "A rich, aromatic coffee with a bold flavor, perfect for energizing your day or enjoying a relaxing moment." ,
        price : "price:100$",
        imageUrl : "images/premium_photo-1723559972702-2659e41dbb5b.avif"
    },
    {
        id: 4,
        title : "espresso",
        dis :"Espresso is a strong, concentrated coffee with a rich aroma and intense flavor, served in a small cup for a quick, energizing boost.",
        price :"price:120$",
        imageUrl : "images/premium_photo-1669687924558-386bff1a0469.avif"
    },
    {
        id: 5,
        title : "americano",
        dis :"Americano is a smooth coffee made by adding hot water to espresso, offering a milder flavor with a rich aroma, perfect for a relaxed coffee experience.",
        price :"price:200$",
        imageUrl : "images/photo-1580661869408-55ab23f2ca6e.avif"
    },
    {
        id: 6,
        title : "mocha coffee",
        dis :"Mocha coffee is a delightful blend of rich espresso, chocolate, and steamed milk, offering a sweet, creamy, and indulgent flavor.",
        price : "price:250$",
        imageUrl : "images/photo-1618576230663-9714aecfb99a.avif"
    },
    {
        id: 7,
        title : "latte",
        dis : "Latte is a smooth and creamy coffee made with espresso and steamed milk, offering a mild flavor and velvety texture, perfect for a comforting coffee break.",
        price :"price:300$",
        imageUrl : "images/photo-1570968915860-54d5c301fa9f.avif"
    },
    {
        id: 8,
        title : "flat white",
        dis : "Flat White is a smooth espresso-based coffee with velvety steamed milk, offering a strong coffee flavor balanced with creamy texture." ,
        price :"pricie:250$",
        imageUrl : "images/photo-1577968897966-3d4325b36b61.avif"
    },
    {
        id: 9,
        title : "Macchiato",
        dis : "Macchiato is a bold espresso topped with a small amount of frothy milk, offering a strong coffee flavor with a touch of creaminess." ,
        price : "price:390$",
        imageUrl : "images/photo-1517701550927-30cf4ba1dba5.avif"
    },
    {
        id: 10,
        title : "Affogato",
        dis : "Affogato is a delicious dessert coffee featuring a shot of hot espresso poured over a scoop of creamy vanilla ice cream, creating a perfect blend of rich and sweet flavors.",
        price : "price:400$",
        imageUrl : "images/premium_photo-1692912807667-3bb177ca4614.avif"
    },
]

function drowProduct(){
    let y = products.map((item) =>{
        return`
        
            <div class="product-item">
                        <img src="${item.imageUrl}" alt="">

                        
                        <div class="product-desc">
                            <h2>${item.title}</h2>
                            <p>dis : ${item.dis}</p>
                            <span>${item.price}</span>
                        </div><!-- /product-desc -->
                        

                        <div class="product-action">
                            <i class="fa-solid fa-heart"></i>
                            <button class="add_to_cart" onclick= "addToCart(${item.id})">Add To Cart</button>
                        </div>

                    </div>
        `
    })

    allProducts.innerHTML = y.join(" ")
}
drowProduct()

//* ////////////////////////////////////////////////////////////////////////////////////////////////

//function check(){
  //if(localStorage.getItem("username")){
    //    window.location = "cartProducts.html"
  //  }else {
  //      window.location = "login.html"
 //  }
// }

let viewProductsDiv = document.querySelector(".veiwProduct div")
let badge = document.querySelector(".badge")

let addedItem = localStorage.getItem("productInCart") ?JSON.parse(localStorage.getItem("productInCart")) : [];
if(addedItem){
    addedItem.map(item =>{
    viewProductsDiv.innerHTML += `<p>${item.title}</p>`
    })
    badge.style.display = "block"
    badge.innerHTML = addedItem.length
}


function addToCart(id) {
    let chooseItem = products.find((item) => item.id === id)
    viewProductsDiv.innerHTML += `<p>${chooseItem.title}</p>`

    addedItem = [...addedItem , chooseItem] //الاسبريد ابوليتور
    localStorage.setItem("productInCart" , JSON.stringify(addedItem))


    let viewProductsDivP = document.querySelectorAll(".veiwProduct div p") // count العداد
    badge.innerHTML = viewProductsDivP.length
            badge.style.display = "block"

    


            veiwProduct.style.display = "block"
}


let cart = document.querySelector(".cart")
let veiwProduct = document.querySelector(".veiwProduct")
cart.addEventListener("click" , () =>{
    if(veiwProduct.innerHTML !=""){
        if(veiwProduct.style.display == "block"){
            veiwProduct.style.display = "none"
        }else {
            veiwProduct.style.display = "block"
        }
    }
})



// home 
window.addEventListener("scroll" , () =>{
    if(window.scrollY > 500){
        home.style.display = "block"
    }else{
        home.style.display = "none"
    }
})