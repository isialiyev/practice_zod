// app.post("/users", (req, res) => {
//     const { name, email, age } = req.body;
// })
//no validation

const { z } = require("zod");

const userSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    age: z.number().int().min(18),
});

app.post("/users", (req, res) => {
    const result = userSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            errors: result.error.format(),
        });
    }
    const user = result.data;
    res.status(201).json(user);
});
