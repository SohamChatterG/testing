
import { app } from ".."
import request from "supertest"
import { describe, expect, it, test, vi } from "vitest"
import { prismaClient } from "../__mocks__/db"

vi.mock("../db")

describe("This is for testing the sum functionality", () => {
    it("should return the sum of two positive numbers", async () => {
        // This code snippet is used to mock the return value of prismaClient.request.create method
        // Now in index.ts after the db call is we console the result we shall see exactly what we are passing below
        // -----
        prismaClient.request.create.mockResolvedValue({
            id: 1,
            a: 1,
            b: 3,
            result: 4,
            type: "Sum"
        });
        // -----
        const data = await request(app).post("/sum").send({
            a: 1,
            b: 3
        })
        expect(data.body.answer).toBe(4)
        expect(data.statusCode).toBe(200)
    })
    test("should return the sum of two zero number", async () => {
        prismaClient.request.create.mockResolvedValue({
            id: 1,
            a: 0,
            b: 0,
            result: 0,
            type: "Sum"
        });
        const res = await request(app).post("/sum").send({
            a: 0,
            b: 0
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(0);
    });

    it("should return the sum of two negative numbers", async () => {
        prismaClient.request.create.mockResolvedValue({
            id: 1,
            a: -1,
            b: -2,
            result: -3,
            type: "Sum"
        });
        const res = await request(app).post("/sum").send({
            a: -1,
            b: -2
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(-3);
    });
})

