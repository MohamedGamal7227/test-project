import { formatProduct } from '../../services/productService.js';

describe("product service unit test", () => {
    test("should format the product data correctly", () => {
        const data = {name: "books", price: 100};
        const result = formatProduct(data);
        expect(result.name).toBe("books");
        expect(result.price).toBe(100);
    });
})