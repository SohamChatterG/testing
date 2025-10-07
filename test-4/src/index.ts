import express from "express";
import { prismaClient } from "./db";
export const app = express();
app.use(express.json());

app.post("/sum", async (req, res) => {
    const a = req.body.a;
    const b = req.body.b;
    const answer = a + b;

    await prismaClient.request.create({
        data: {
            a: a,
            b: b,
            type: "Sum",
            result: a + b
        }
    })

    res.json({
        answer
    })
});

app.post("/multiply", (req, res) => {
    const a = req.body.a;
    const b = req.body.b;
    if (a > 100 || b > 100) {
        return res.status(422).json({
            msg: "Too large numbers"
        })
    }
    const answer = a * b;

    res.json({
        answer
    })
});

// NOTE: with test cases we dont write the
// app.listen(PORT);
// in the same file this is because
// app.listen() starts a real HTTP server.
// When you import a file, Node executes it top - to - bottom.
// So if app.listen() is inside that file, importing it = starting the server.
// To avoid that, keep app.listen() in a separate startup file(like bin.js or server.js).
// and them start the main server as node bin.js or node server.js and not node index.js