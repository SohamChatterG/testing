
import { app } from ".."
import request from "supertest"
import { describe, expect, it, test, vi } from "vitest"
// Mocking Db -> this basically fakes the db call by providing a mock function for create method
// "../db" is the path to the actual db file which we are mocking
vi.mock("../db", () => {
    return {
        prismaClient: {
            request: {
                create: vi.fn()
            }
        }
    }
})
// But this aint a good practice as we have to mock each insert, de3lete, update etc operation manually for each schema in the db
// so we use deep mocking
// Deep mocking -> let vitest figure out the type of each method and mock them automatically


// Note : also writing this vi.mock() function in every test file is not a good practice so we create __mock__ at the same level as the file which we want to mock and write this function in there then we dont need to write it in every test file

describe("This is for testing the sum functionality", () => {
    it("should return the sum of two positive numbers", async () => {
        const data = await request(app).post("/sum").send({
            a: 1,
            b: 3
        })
        expect(data.body.answer).toBe(4)
        expect(data.statusCode).toBe(200)
    })
    test("should return the sum of two zero number", async () => {
        const res = await request(app).post("/sum").send({
            a: 0,
            b: 0
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(0);
    });

    it("should return the sum of two negative numbers", async () => {
        const res = await request(app).post("/sum").send({
            a: -1,
            b: -2
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(-3);
    });
})

