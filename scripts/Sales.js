// fetch prices for entrees from database
// fetch prices for veggies from database
// fetch prices for sides from database

const getEntreePrice = async (entreeID) => {
  const response = await fetch("http://localhost:8088/entrees");
  const entrees = await response.json();

  for (const entree of entrees) {
    if (entree.id === entreeID) {
      return parseFloat(entree.price);
    }
  }
  return 0;
};

const getVeggiePrice = async (vegetableID) => {
  const response = await fetch("http://localhost:8088/vegetables");
  const veggies = await response.json();

  for (const veggie of veggies) {
    if (veggie.id === vegetableID) {
      return parseFloat(veggie.price);
    }
  }
  return 0;
};

const getSidePrice = async (sideID) => {
  const response = await fetch("http://localhost:8088/sides");
  const sides = await response.json();

  for (const side of sides) {
    if (side.id === sideID) {
      return parseFloat(side.price);
    }
  }
  return 0;
};

export const Sales = async () => {
  const response = await fetch("http://localhost:8088/purchases");
  const sales = await response.json();

  let html = ``;

  // iterate through sales array
  const salesHTML = await Promise.all(
    sales.map(async (sale) => {
      const entreePrice = await getEntreePrice(sale.entreeID);
      const veggiePrice = await getVeggiePrice(sale.vegetableID);
      const sidePrice = await getSidePrice(sale.sideID);

      let totalPrice = entreePrice + veggiePrice + sidePrice;

      return `<div class="sales-list"> Receipt #${
        sale.id
      } = $${totalPrice.toFixed(2)}</div>`;
    })
  );

  html += salesHTML.join("");

  return html;
};

// export const Sales = async () => {
//     const response = await fetch("http://localhost:8088/purchases")
//     const sales = await response.json()

//     let html = ``

//     // iterate through sales array
//     for (const sale of sales) {

//         const entreePrice = await getEntreePrice(sale.entreeID)
//         const veggiePrice = await getVeggiePrice(sale.vegetableID)
//         const sidePrice = await getSidePrice(sale.sideID)

//         let totalPrice = entreePrice + veggiePrice + sidePrice

//         html += `<div class="sales-list"> Receipt #${sale.id} = $${totalPrice.toFixed(2)}</div>`
//     }

//     return html
// }
// match selections to to prices
// get total price for selections
// display total
