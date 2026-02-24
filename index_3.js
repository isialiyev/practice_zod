const express = require("express")
const { z } = require("zod")

const app = express()
app.use(express.json())

const userSchema = z.object({
    name: z.string(),
    age: z.number()
});

const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json(result.error.format());
    }
    req.body = result.data;
    next();
};
app.post("/users", validate(userSchema), (req, res) => {
    res.json(req.body);
})