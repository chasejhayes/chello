import 'dotenv/config';
import express from 'express';
const app = express();
import boardRouter from './routes/boards.ts';
import userRouter from './routes/users.ts';

app.use(express.json());

const PORT = process.env.PORT;
console.log(PORT);




app.use('/api/boards', boardRouter);
app.use('/api/user', userRouter);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});