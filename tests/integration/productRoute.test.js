import request from "supertest";
import mongoose from "mongoose";
import app from "../../app";
import dotenv from "dotenv";
dotenv.config();

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URL);
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe("POST /products", () => {
    test("should create new product", async () => {
        const res = await request(app)
            .post("/products")
            .send({name: "pen", price: 10})
        
        expect(res.status).toBe(201);
        expect(res.body.name).toBe("pen");
    });
});