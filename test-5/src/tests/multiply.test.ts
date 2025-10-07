import { describe, it, expect, test, vi, beforeEach } from "vitest"
import request from "supertest"
import { app } from "../index"
import { prismaClient } from "../__mocks__/db"

vi.mock("../db")

describe("This is for testing the multiplication functionality", () => {
    beforeEach(() => { // this line is required to clear the mock data after each test case
        vi.clearAllMocks();
    });
    it("should return the multiplication of two positive numbers", async () => {
        // This code snippet is used to mock the return value of prismaClient.request.create method
        // Now in index.ts after the db call is we console the result we shall see exactly what we are passing below

        prismaClient.request.create.mockResolvedValue({
            id: 1,
            a: 1,
            b: 3,
            result: 3,
            type: "Multiply"
        });
        const data = await request(app).post("/multiply").send({
            a: 1,
            b: 3
        })
        expect(data.body.answer).toBe(3)
        expect(data.statusCode).toBe(200)
    })
    test("should return the multiplication of two zero number", async () => {
        // prismaClient.request.create.mockResolvedValue({
        //     id: 1,
        //     a: 0,
        //     b: 0,
        //     result: 0,
        //     type: "Multiply"
        // });
        const res = await request(app).post("/multiply").send({
            a: 0,
            b: 0
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(0);
    });
    test("should return the multiplication if > 100", async () => {
        const res = await request(app).post("/multiply").send({
            a: 1000,
            b: 0
        });
        expect(res.statusCode).toBe(422);
        expect(res.body.msg).toBe('Too large numbers');
    });


})