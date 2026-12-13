// class = (ES6 feature) provides a more structured and cleaner way to 
//         work with objects compared to tradisional constructuor function
//         example, static keyword, encapsulation, inheritance

class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log(`Product: ${this.name}`);
        console.log(`Price: RM${this.price.toFixed(2)}`);
    }

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }
}

const product1 = new Product("Shirt", 19.99);
const product2 = new Product("Pant", 10.00);

product2.displayProduct();

const total = product2.calculateTotal(0.06);
console.log(`Total price (with tax): RM${total.toFixed(2)}`);