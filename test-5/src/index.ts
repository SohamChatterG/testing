import express from "express";
import { prismaClient } from "./db";
export const app = express();
app.use(express.json());

app.post("/sum", async (req, res) => {
    const a = req.body.a;
    const b = req.body.b;
    const answer = a + b;
    console.log("a +b", a + b);
    // as this is mocked while testing, thus the result variable will be undefined and thus the res.json result.id will give us error
    // for this use case we use, mockResolvedValue 
    const result = await prismaClient.request.create({
        data: {
            a: a,
            b: b,
            type: "Sum",
            result: a + b
        }
    })

    res.json({
        answer,
        id: result.id
    })
});

app.post("/multiply", async (req, res) => {
    const a = req.body.a;
    const b = req.body.b;
    if (a > 100 || b > 100) {
        return res.status(422).json({
            msg: "Too large numbers"
        })
    }
    const answer = a * b;

    const result = await prismaClient.request.create({
        data: {
            a: a,
            b: b,
            type: "Multiply",
            result: a * b
        }
    })
    res.json({
        answer,
        id: result.id
    })
});

