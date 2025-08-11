function calculateElectronicsBudget(laptopQuantity, tabletQuantity, mobileQuantity) {
    if(typeof laptopQuantity !== "number" || typeof tabletQuantity !=="number" ||  typeof mobileQuantity !== "number"){
        return "Quantity Should be in Number"
    };
    
    let laptopPrice = 35000;
    let tabletPrice = 15000;
    let mobilePrice = 20000;
    let totalLaptopPrice = laptopPrice * laptopQuantity;
    let totalTabletPrice = tabletPrice * tabletQuantity;
    let totalMobilePrice = mobilePrice * mobileQuantity;
    let totalePrice = totalLaptopPrice + totalTabletPrice + totalMobilePrice
    return `${totalePrice}tk`
}

let result = calculateElectronicsBudget(2, 5, 50);
console.log(result);
