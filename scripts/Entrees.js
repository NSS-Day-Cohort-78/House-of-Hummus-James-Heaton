import { setEntreeID } from "./TransientState.js";

// add change event listener to
// invoke setEntreeID to change transient state
const handleEntreeSelection = (clickEvent) => {
  if (clickEvent.target.name === "entree") {
    setEntreeID(parseInt(clickEvent.target.value));
  }
};

export const Entrees = async () => {
  // fetch entrees from database
  const response = await fetch("http://localhost:8088/entrees");
  const entrees = await response.json();

  document.addEventListener("click", handleEntreeSelection);

  let html = `<div class="options">
        <h2>Base Dish</h2>
    `;

  // interate through entrees array
  // display entree names
  for (const entree of entrees) {
    html += `<div><input type="radio" name="entree" value="${entree.id}" /> ${entree.name}</div>`;
  }

  html += `</div>`;
  return html;
};
