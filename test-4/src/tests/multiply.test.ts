import { describe, it, expect, test, vi } from "vitest"
import request from "supertest"
import { app } from "../index"

// 1> Note : also writing this vi.mock() function in every test file is not a good practice so we create __mock__ at the same level as the file which we want to mock and write this function in there then we dont need to write it in every test file

// vi.mock("../db", () => {
//     return {
//         prismaClient: {
//             request: {
//                 create: vi.fn()
//             }
//         }
//     }
// })

// 2> thus: what happens now is whenever the code tries to import from db it sees this has been mocked and thus goes to mocks folder and find the db file from there
vi.mock("../db")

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
    test("should return the multiplication if > 100", async () => {
        const res = await request(app).post("/multiply").send({
            a: 1000,
            b: 0
        });
        expect(res.statusCode).toBe(422);
        expect(res.body.msg).toBe('Too large numbers');
    });


})