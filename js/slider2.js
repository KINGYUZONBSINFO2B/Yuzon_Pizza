const container = document.getElementById("pizzas");

const menu = {
  pizza: [
    { name: "PROSCIUTTO PIZZA", price: "$25.00", img: "../IMG/prosciutto.png" },
    { name: "PROSCIUTTO PIZZA", price: "$25.00", img: "../IMG/prosciutto.png" },
    { name: "PROSCIUTTO PIZZA", price: "$25.00", img: "../IMG/prosciutto.png" },
    { name: "PROSCIUTTO PIZZA", price: "$25.00", img: "../IMG/prosciutto.png" },
    { name: "PROSCIUTTO PIZZA", price: "$25.00", img: "../IMG/prosciutto.png" },
    { name: "PROSCIUTTO PIZZA", price: "$25.00", img: "../IMG/prosciutto.png" },
  ],
  burger: [
    { name: "CHEESE BURGER", price: "$15.00", img: "../IMG/CHEESE BURGER.png" },
    { name: "CHEESE BURGER", price: "$15.00", img: "../IMG/CHEESE BURGER.png" },
    { name: "CHEESE BURGER", price: "$18.00", img: "../IMG/CHEESE BURGER.png" },
    { name: "CHEESE BURGER", price: "$15.00", img: "../IMG/CHEESE BURGER.png" },
    { name: "CHEESE BURGER", price: "$15.00", img: "../IMG/CHEESE BURGER.png" },
    { name: "CHEESE BURGER", price: "$18.00", img: "../IMG/CHEESE BURGER.png" },
  ],
  chicken: [
    {
      name: "CHICKEN FILLET",
      price: "$15.00",
      img: "../IMG/CHICKEN WITH BREAD.png",
    },
    {
      name: "CHICKEN FILLET",
      price: "$15.00",
      img: "../IMG/CHICKEN WITH BREAD.png",
    },
    {
      name: "CHICKEN FILLET",
      price: "$18.00",
      img: "../IMG/CHICKEN WITH BREAD.png",
    },
    {
      name: "CHICKEN FILLET",
      price: "$15.00",
      img: "../IMG/CHICKEN WITH BREAD.png",
    },
    {
      name: "CHICKEN FILLET",
      price: "$15.00",
      img: "../IMG/CHICKEN WITH BREAD.png",
    },
    {
      name: "CHICKEN FILLET",
      price: "$18.00",
      img: "../IMG/CHICKEN WITH BREAD.png",
    },
  ],
  drinks: [
    { name: "ORANGE JUICE", price: "$15.00", img: "../IMG/ORANGE DRINK.png" },
    { name: "ORANGE JUICE", price: "$15.00", img: "../IMG/ORANGE DRINK.png" },
    { name: "ORANGE JUICE", price: "$18.00", img: "../IMG/ORANGE DRINK.png" },
    { name: "ORANGE JUICE", price: "$15.00", img: "../IMG/ORANGE DRINK.png" },
    { name: "ORANGE JUICE", price: "$15.00", img: "../IMG/ORANGE DRINK.png" },
    { name: "ORANGE JUICE", price: "$18.00", img: "../IMG/ORANGE DRINK.png" },
  ],
  cake: [
    { name: "MUFFIN", price: "$15.00", img: "../IMG/MUFFIN-CAKE.png" },
    { name: "MUFFIN", price: "$15.00", img: "../IMG/MUFFIN-CAKE.png" },
    { name: "MUFFIN", price: "$18.00", img: "../IMG/MUFFIN-CAKE.png" },
    { name: "MUFFIN", price: "$15.00", img: "../IMG/MUFFIN-CAKE.png" },
    { name: "MUFFIN", price: "$15.00", img: "../IMG/MUFFIN-CAKE.png" },
    { name: "MUFFIN", price: "$18.00", img: "../IMG/MUFFIN-CAKE.png" },
  ],
};

function loadMenu(type) {
  container.innerHTML = "";

  menu[type].forEach((item) => {
    container.innerHTML += `
    
      <div class="pizza">
        <div class="pizza__img">
          <img class="py-2 w-45 lg:ml-35" src="${item.img}" />
        </div>
        <h4 class="text-white text-sm">${item.name}</h4>
        <h5 class="text-white text-sm">${item.price}</h5>
        <i class="fa-solid fa-star text-secondary text-sm"></i>
        <i class="fa-solid fa-star text-secondary text-sm"></i>
        <i class="fa-solid fa-star text-secondary text-sm"></i>
        <i class="fa-solid fa-star text-secondary text-sm"></i>
        <i class="fa-solid fa-star text-secondary text-sm"></i>
        <p class="mt-3">
          <a class="btn btn--red" href="#">Read more</a>
        </p>
      </div>
       
    `;
  });
}

// CLICK EVENTS
document.getElementById("pizzaBtn").addEventListener("click", function (e) {
  e.preventDefault();
  loadMenu("pizza");
});

document.getElementById("burgerBtn").addEventListener("click", function (e) {
  e.preventDefault();
  loadMenu("burger");
});
document.getElementById("chickenBtn").addEventListener("click", function (e) {
  e.preventDefault();
  loadMenu("chicken");
});
document.getElementById("drinksBtn").addEventListener("click", function (e) {
  e.preventDefault();
  loadMenu("drinks");
});
document.getElementById("cakeBtn").addEventListener("click", function (e) {
  e.preventDefault();
  loadMenu("cake");
});

// 🔥 THIS LINE MAKES PIZZA SHOW FIRST
loadMenu("pizza");
