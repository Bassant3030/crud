var productNameInput=document.getElementById('productName');
var productPriceInput=document.getElementById('productPrice');
var productCategoryInput=document.getElementById('productCategory');
var productDescInput=document.getElementById('productDesc');
var productImageInput=document.getElementById('productImage');
var searchInput=document.getElementById('searchInput');
var addBtn=document.getElementById('addBtn');
var updateBtn=document.getElementById('updateBtn');

var productContainer;
if(localStorage.getItem("products") == null){
    productContainer=[];
}
else{
    productContainer=JSON.parse(localStorage.getItem('products'));
    displayProducts();
}

//localStorage.setItem('username','ahmed');
//localStorage.clear();
//localStorage.length();
//localStorage.removeItem('username');
//alert(localStorage.getItem('username'));
//sessionStorage.length



function addProduct(){
    var product={code:productNameInput.value,
        price:productPriceInput.value,
        category:productCategoryInput.value,
        desc:productDescInput.value,
        image:`images/products/${productImageInput.files[0]?.name}` 
    }
    productContainer.push(product);
    displayProducts();
    localStorage.setItem('products',JSON.stringify(productContainer));
    clearForm();

    
}

function clearForm(){
    productNameInput.value=null;
    productPriceInput.value=null;
    productCategoryInput.value=null;
    productDescInput.value=null;
    productImageInput.value=null;
}
function displayProducts(){
    var cartona=``;
    for(var i=0;i<productContainer.length;i++){
        cartona+=`<div class="col-md-2 col-sm-6">
                <div class="product">
                    <img class="w-100" src="${productContainer[i].image}"  alt="product name">
                    <h2 class="h4 mt-3">${productContainer[i].code}</h2>
                    <p class="text-secondary mb-2">${productContainer[i].desc}</p>
                    <h3 class="h5"> <span class="fw-bolder">price :</span> ${productContainer[i].price}</h3>
                    <h3 class="h5"> <span class="fw-bolder">Category :</span>${productContainer[i].category}</h3>
                <button onclick="deleteProduct(${i});" class="btn btn-outline-danger btn-sm w-100 my-2">Delete</button>
                <button onclick="setFormForUpdate(${i});" class="btn btn-outline-warning btn-sm w-100 my-2">Update <i class="fas fa-pen"></i></button> 

                </div>
            </div>`;
    }
    document.getElementById('rowData').innerHTML=cartona;
 
}


function deleteProduct(deletedIndex){
    productContainer.splice(deletedIndex,1);
    displayProducts();
    localStorage.setItem('products',JSON.stringify(productContainer));
}

function searchProducts(){
    var term = searchInput.files ;
    var cartona=``;
    for (var i=0; i<productContainer.length;i++){
        if(productContainer[i].code.toLowerCase().includes(term.toLowerCase()) == true ){
            cartona+=`<div class="col-md-2 col-sm-6">
                <div class="product">
                    <img class="w-100" src="${prodactContainer[i].image}"  alt="product name">
                    <h2 class="h4 mt-3">${productContainer[i].code}</h2>
                    <p class="text-secondary mb-2">${productContainer[i].desc}</p>
                    <h3 class="h5"> <span class="fw-bolder">price :</span> ${productContainer[i].price}</h3>
                    <h3 class="h5"> <span class="fw-bolder">Category :</span>${productContainer[i].category}</h3>
                <button onclick="deleteProduct(${i});" class="btn btn-outline-danger btn-sm w-100 my-2">Delete</button>
                <button onclick="setFormForUpdate(${i});" class="btn btn-outline-warning btn-sm w-100 my-2">Update <i class="fas fa-pen"></i></button> 

                </div>
            </div>`;
        }
    }
    document.getElementById('rowData').innerHTML=cartona;

}
var updatedIndex;
function setFormForUpdate(i){
    updatedIndex=i;
    addBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');
    productNameInput.value=productContainer[updatedIndex].code;
    productPriceInput.value=productContainer[updatedIndex].price;
    productCategoryInput.value=productContainer[updatedIndex].category;
    productDescInput.value=productContainer[updatedIndex].desc;
}

function updateProduct(){
    addBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');
    productContainer[updatedIndex].code=productNameInput.value;
    productContainer[updatedIndex].price=productPriceInput.value;
    productContainer[updatedIndex].desc=productDescInput.value;
    productContainer[updatedIndex].category=productCategoryInput.value;
    displayProducts();
    localStorage.setItem('products',JSON.stringify(productContainer));
    clearForm();
}

function validateProductName(){
    var regex = /^[A-Z][a-z]{2,8}$/;
    var myStr = productNameInput.value;

    if(regex.test(myStr) == true)
    {
        console.log('match');
    }
    else
    {
        console.log('no match');
    }
}


//الصيغة الاولى هى الاكثر استخداما
/*
^01[^0152][0-9]{8}$   ينتهى ب 8 و يبدأ ب 01 و ميكنش فيه 0152
\+2
? = {0,1}
* = {0,}
+ = مرة على الأقل أو أكتر من مرة {1, }

\d = 0 - 9
\D{3} أى 3 حاجات مش أرقام
\w = [a-zA-Z0-9_]
\W يبقى مش...

var x= /[a-z0-9#_]/
var x= /[^abc]/  مش a or b or c
لازم يكون فى النهاية $
var x= /web[a-z0-9#_]web/
var y = new RegExp('')
( | ) or
{3,}يعنى 3 مرات فيما فوق
regexp101 موقع
*/

/*productContainer.push(product); */

/*     console.log(productContainer); */

/*-3">`+productContainer[i].code+`</h */
/*-3">${productContainer[i].code}</h */   
/* <button class="btn btn-outline-danger btn-sm w-100 my-2">Delete </button>
    <button class="btn btn-outline-warning btn-sm w-100 my-2">Update <i class="fas fa-pen"></button> 
    <button class="btn btn-outline-danger btn-sm w-100 my-2">Delete <i class="fas fa-trash-alt"></button>
*/

/*    "samsung".toLowerCase().includes(term.toLowercase()) */