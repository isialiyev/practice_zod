const express = require("express");
const { z } = require("zod");
const productProduct = z.object({
    title: z.string().min(3),
    price: z.number().positive(),
    inStock: z.boolean(),
    tags: z.array(z.string()).optional(),
});

app.get("/users/: id", (req, res) => {
    const result = productProduct.safeParse(req.params);

    if (!result.success) {
        return res.status(400).json({ error: "Invalid ID" });
    }

    const id = parseInt(result.data.id);
    res.json({ id });
});

