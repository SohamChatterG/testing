// import { describe, expect, test, it } from '@jest/globals';
// import request from "supertest";
// import { app } from "../index"

// describe("POST /sum", () => {
//     it("should return the sum of two numbers", async () => {
//         const res = await request(app).post("/sum").send({
//             a: 1,
//             b: 2
//         });
//         expect(res.statusCode).toBe(200);
//         expect(res.body.answer).toBe(3);
//     });

//     it("should return the sum of two negative numbers", async () => {
//         const res = await request(app).post("/sum").send({
//             a: -1,
//             b: -2
//         });
//         expect(res.statusCode).toBe(200);
//         expect(res.body.answer).toBe(-3);
//     });

//     it("should return the sum of two zero number", async () => {
//         const res = await request(app).post("/sum").send({
//             a: 0,
//             b: 0
//         });
//         expect(res.statusCode).toBe(200);
//         expect(res.body.answer).toBe(0);
//     });
// });


import { app } from ".."
import request from "supertest"
import { describe, expect, it, test } from "@jest/globals"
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