import { describe, it, expect, test } from "@jest/globals"
import request from "supertest"
import { app } from "../index"
describe("This is for testing the multiplication functionality", () => {
    it("should return the multiplication of two positive numbers", async () => {
        const data = await request(app).post("/multiply").send({
            a: 1,
            b: 3
        })
        expect(data.body.answer).toBe(3)
        expect(data.statusCode).toBe(200)
    })
    test("should return the multiplication of two zero number", async () => {
        const res = await request(app).post("/multiply").send({
            a: 0,
            b: 0
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(0);
    });
    // NOTE : how we check the msg
    test("should return the multiplication if > 100", async () => {
        const res = await request(app).post("/multiply").send({
            a: 1000,
            b: 0
        });
        expect(res.statusCode).toBe(422);
        expect(res.body.msg).toBe('Too large numbers');
    });


})