import { setSideID } from "./TransientState.js";

// add change event listener to
// invoke setSideID to change transient state
const handleSideSelection = (clickEvent) => {
  if (clickEvent.target.name === "sides") {
    setSideID(parseInt(clickEvent.target.value));
  }
};

export const Sides = async () => {
  // fetch sides from database
  const response = await fetch("http://localhost:8088/sides");
  const sides = await response.json();

  document.addEventListener("click", handleSideSelection);

  let html = `<div class="options">
        <h2>Sides</h2>
    `;

  // iterate through sides array
  // display sides titles
  for (const side of sides) {
    html += `<div><input type="radio" name="sides" value="${side.id}" /> ${side.title}</div>`;
  }

  html += `</div>`;
  return html;
};
