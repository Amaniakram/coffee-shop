const customerDrinks = {
    name: 'Girls Coffee Shop',
    sugar: '3 tsp',
    isReady: true,
};

// This Log the entire object

console.log(customerDrink);

if (customerDrinks.isReady) {
    console.log(`Ready for pickup, ${customerDrinks.name} with ${customerDrinks.sugar} sugar`);

} else{
    console.log(`Still in order: ${customerDrinks['name']} with ${customerDrinks['sugar']} sugars.`);
}

  