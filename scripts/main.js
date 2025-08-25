import { FoodTruck } from "./FoodTruck.js";

const mainContainer = document.querySelector("#container");

const renderAllHTML = async () => {
  mainContainer.innerHTML = await FoodTruck();
};

renderAllHTML();

document.addEventListener("displayOrders", (event) => {
  console.log("The state has changed. Regenerating HTML...");
  renderAllHTML();
});
