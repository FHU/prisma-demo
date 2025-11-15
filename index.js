import express from 'express'
import cors from 'cors'
import prisma from "./prisma.js"

const PORT = 3000
const app = express()

// Middleware
app.use(cors());
app.use(express.json());

app.get("/users", async (req, res)=> {
    const users = await prisma.user.findMany();

    res.json(users);
})


app.listen(PORT, ()=> {
    console.log(`Listening on http://localhost:${PORT}`)
})