2.
const products = [{
        id: 101,
        name: "iPhone 14",
        brand: "Apple",
        price: 1200,
        currency: "USD",
        categories: ["electronics", "phones"],
        stock: 5,
        rating: 4.8
    },
    {
        id: 102,
        name: "Samsung TV 55inch",
        brand: "Samsung",
        price: 800,
        currency: "USD",
        categories: ["electronics", "tv"],
        stock: 0,
        rating: 4.5
    }, {
        id: 103,
        name: "iPhone 16",
        brand: "Apple",
        price: 1300,
        currency: "USD",
        categories: ["electronics", "phones"],
        stock: 7,
        rating: 4.9
    },
    {
        id: 104,
        name: "Teckno",
        brand: "Teckno",
        price: 800000,
        currency: "USD",
        categories: ["electronics", "phones"],
        stock: 0,
        rating: 4.1
    }, {
        id: 105,
        name: "iPhone 12",
        brand: "Apple",
        price: 1100,
        currency: "USD",
        categories: ["electronics", "phones"],
        stock: 0,
        rating: 4.8
    },
    {
        id: 106,
        name: "Samsung laptop",
        brand: "Samsung",
        price: 700,
        currency: "USD",
        categories: ["accessories", "laptop"],
        stock: 1,
        rating: 3.5
    }, {
        id: 107,
        name: "iPhone 7",
        brand: "Apple",
        price: 1800,
        currency: "USD",
        categories: ["accessories", "phones"],
        stock: 9,
        rating: 2.8
    },
    {
        id: 108,
        name: "Samsung TV 65inch",
        brand: "Samsung",
        price: 800,
        currency: "USD",
        categories: ["electronics", "tv"],
        stock: 1,
        rating: 4.1
    }
];
const accessories = products.filter(product =>
    product.categories.includes("accessories")
);

console.log("acccessories:", accessories);
const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.stock);
}, 0);

console.log("Total Inventory Value:", totalInventoryValue);
const outOfStock = products.filter(product => product.stock === 0);

console.log("Out of Stock Products:", outOfStock);

const mostExpensiveProduct = products.reduce((max, product) => {
    return product.price > max.price ? product : max;
});

console.log("Most Expensive Product:", mostExpensiveProduct);
const groupedByBrand = products.reduce((acc, product) => {
    if (!acc[product.brand]) {
        acc[product.brand];
    }
    acc[product.brand].push(product);
    return acc;
}, {});

console.log("Grouped by Brand:", groupedByBrand);