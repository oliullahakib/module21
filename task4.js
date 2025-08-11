    const phones = [
        { model: "16pro", brand: "Iphone", price: 95000 },
        { model: "M35", brand: "Samsung", price: 40000 },
        { model: "f16", brand: "Oppo", price: 26000 },
        { model: "n30", brand: "Nokia", price: 35000 },
        { model: "15promax", brand: "Iphone", price: 105000 },
        { model: "F12", brand: "HTC", price: 48000 },
    ];

    function findAveragePhonePrice(phones){
        let sum = 0;
        for (const phone of phones) {
            sum = sum + phone.price;
        }
        let avarage = sum / phones.length
        return `${avarage.toFixed(2)}tk`
    }

    console.log(findAveragePhonePrice(phones));
    