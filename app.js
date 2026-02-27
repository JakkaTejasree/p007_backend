import express from 'express';
import cors from 'cors';
import usersRouter from './controllers/usersController.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", usersRouter);

app.get("/", (req, res) => {
    res.json({ msg: "Hello World from app.js" });
});
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log("Server running on http://localhost:" +PORT);
});