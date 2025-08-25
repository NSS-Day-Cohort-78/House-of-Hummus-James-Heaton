// import postOrder from transientState\
import { placeOrder } from "./TransientState.js";

export const handleButtonClick = async (clickEvent) => {
  if (clickEvent.target.id === "purchase") {
    await placeOrder();
  }
};

// create and export button function
export const PurchaseButton = async () => {
  return `<button id="purchase">Purchase Combo</button>`;
};

// add event listener for button click
// clickEvent.target.id === "purchase"
// if all selections have been made, invoke postOrder
// if not, display alert
