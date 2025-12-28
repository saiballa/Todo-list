let modal = document.getElementById("detailsModal");
let closeModal = document.getElementById("closeModal");
let edited = null;
let isFirstLoad = true;

window.onload = function (){
    displayProducts();
}

    function addProducts(){
        let name = document.getElementById("productName").value.trim();
        let price = document.getElementById("productPrice").value.trim();

        if(!name || !price){
            alert("Please enter your name and price");
            document.getElementById("productName").value="";
            document.getElementById("productPrice").value="";
            return null;
        }

        let products = JSON.parse(localStorage.getItem("products")) || [];

        //user is already in list or not
        let userExit = products.find((user)=>{
            if(user.name == name){
                return user;
            }
        })
        if(userExit){
            alert("duplicate user");
            document.getElementById("productName").value="";
            document.getElementById("productPrice").value="";
            return null;
        }

        if(edited !== null){
          products.forEach((user) =>{
                      if( user.id == edited){
                        user.name=document.getElementById("productName").value.trim()
                        user.price=document.getElementById("productPrice").value.trim();
                      }
                    });

                    localStorage.setItem("products",JSON.stringify(products));
                    edited=null;
                    document.getElementById("addNewProduct").textContent = 'add product';
                    document.getElementById("productName").value="";
                    document.getElementById("productPrice").value="";
                    displayProducts();
                    return;
        }


        let newProduct = {
            id:Date.now(),
            name:name,
            price:Number(price)
        }
        products.push(newProduct);
        localStorage.setItem("products",JSON.stringify(products));

        document.getElementById("productName").value="";
        document.getElementById("productPrice").value="";

        displayProducts();
    }

function displayProducts(list = null) {
  let table = document.querySelectorAll("table")[1];
  table.innerHTML = "";

  let products = list || JSON.parse(localStorage.getItem("products")) || [];

  if (products.length === 0 && !isFirstLoad){
        table.innerHTML = `
        <tr>
            <td colspan="4" style="text-align:center">Data not found</td>
        </tr>`;
        isFirstLoad=true;
    return;
  }

  products.forEach((product, index) => {
    let row = document.createElement("tr");
    row.dataset.id = product.id;

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${product.name}</td>
      <td>${product.price}</td>
      <td>
        <button class="view">👁️</button>
        <button class="edit">✍</button>
        <button class="delete">❌</button>
      </td>
    `;

    table.appendChild(row);
  });
}

document.querySelectorAll("table")[1].addEventListener("click", function (e) {
  let id = e.target.closest("tr")?.dataset.id;
  if (!id) return;

  let products = JSON.parse(localStorage.getItem("products")) || [];
  let product = products.find(p => p.id == id);

  // DELETE
  if (e.target.classList.contains("delete")) {
    products = products.filter(p => p.id != id);
    localStorage.setItem("products", JSON.stringify(products));
    if(products.length === 0){
      isFirstLoad=false;
    }
    displayProducts();
  }

  // VIEW
  if (e.target.classList.contains("view")) {
    detailName.textContent = `Name: ${product.name}`;
    detailPrice.textContent = `Price: ${product.price}`;
    modal.style.display = "block";
  }

  // EDIT
  if (e.target.classList.contains("edit")) {
    document.getElementById("productName").value = product.name;
    document.getElementById("productPrice").value = product.price;
    edited = id;
    document.getElementById("addNewProduct").textContent = "Update Product";
  }
});


    //delete functionality
    closeModal.addEventListener("click",function(){
        modal.style.display = "none";
    })
    window.onclick = (event) => {
      if (event.target == modal) {
        modal.style.display = "none";
      }
    };

  function searchItem() {
    let table = document.querySelectorAll("table")[1];
    let value = document.getElementById("searchName").value.trim().toLowerCase();
    let products = JSON.parse(localStorage.getItem("products")) || [];

  if (!value) {
    alert("Enter product name");
    return;
  }

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  if(filtered.length===0){
    isFirstLoad=false;
  }

  document.getElementById("searchName").value="";
  displayProducts(filtered);
}
