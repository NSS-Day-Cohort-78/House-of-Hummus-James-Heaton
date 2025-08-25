import { Entrees } from "./Entrees.js";
import { Veggies } from "./Vegetables.js";
import { Sides } from "./SideDishes.js";
import { PurchaseButton } from "./PurchaseButton.js";
import { handleButtonClick } from "./PurchaseButton.js";
import { Sales } from "./Sales.js";

export const FoodTruck = async () => {
  const entreesHTML = await Entrees();
  const veggiesHTML = await Veggies();
  const sidesHTML = await Sides();
  const button = await PurchaseButton();
  const salesHTML = await Sales();

  document.addEventListener("click", handleButtonClick);

  return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>

        <article class="choices">
            ${entreesHTML}
            ${veggiesHTML}
            ${sidesHTML}
        </article>

        <article>
            ${button}
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `;
};
