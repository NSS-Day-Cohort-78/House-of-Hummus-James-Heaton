const transientState = {
  entreeID: 0,
  vegetableID: 0,
  sideID: 0,
};

export const setEntreeID = (selectedChoice) => {
  transientState.entreeID = parseInt(selectedChoice);
  console.log(transientState);
};

export const setVegetableID = (selectedChoice) => {
  transientState.vegetableID = parseInt(selectedChoice);
  console.log(transientState);
};

export const setSideID = (selectedChoice) => {
  transientState.sideID = parseInt(selectedChoice);
  console.log(transientState);
};

// create and export postOrder function
export const placeOrder = async () => {
  if (
    transientState.entreeID > 0 &&
    transientState.vegetableID > 0 &&
    transientState.sideID > 0
  ) {
    const postOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transientState),
    };

    const response = await fetch(
      "http://localhost:8088/purchases",
      postOptions
    );

    const customEvent = new CustomEvent("displayOrders");
    document.dispatchEvent(customEvent);

    transientState.entreeID = 0;
    transientState.vegetableID = 0;
    transientState.sideID = 0;

    console.log(transientState);
  } else {
    alert("You must make all selections before submitting your order");
  }
};
// POST transient state to database
// fetch and post to "http://localhost:8088/orders"
// create custom event for re-render
// reset transientStatevedata
