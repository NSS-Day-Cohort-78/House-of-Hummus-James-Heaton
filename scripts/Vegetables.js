import { setVegetableID } from "./TransientState.js";

// add change event listener to
// invoke setVegetableID to change transient state
const handleVeggieSelection = (clickEvent) => {
  if (clickEvent.target.name === "veggies") {
    setVegetableID(parseInt(clickEvent.target.value));
  }
};

export const Veggies = async () => {
  // fetch veggies from database
  const response = await fetch("http://localhost:8088/vegetables");
  const veggies = await response.json();

  document.addEventListener("click", handleVeggieSelection);

  let html = `<div class="options">
        <h2>Vegetable</h2>
    `;

  // iterate through veggies array
  // display veggie types
  for (const veggie of veggies) {
    html += `<div><input type="radio" name="veggies" value="${veggie.id}" /> ${veggie.type}</div>`;
  }

  html += `</div>`;
  return html;
};
