import 'dotenv/config';
import express, { type Response } from 'express';
const app = express();
import type { User, NewBoard, Boards } from './types.ts';

app.use(express.json());

const PORT = process.env.PORT;
console.log(PORT);


const user: User =
{
    firstName: "Chase",
    lastName: "Hayes",
    position: "Junior"
};

const boards: Boards[] = [
    {
        name: "Morning routine",
        creator: "ChaseH",
        dueDate: "03/18/1998",
        urgent: true,
        tasks: ["Brush teeth", "Wash face", "Get dressed"],
        id: "124kjfkds"
    },
        {
        name: "Afternoon routine",
        creator: "ChaseH",
        dueDate: "03/18/1900",
        urgent: true,
        tasks: ["Feed cats", "Bath snake", "break up with Maddie"],
        id: "jroi32344"
    },

];

app.get('/api/user', (_req, res: Response<User>) => {
    console.log(`get User: ${user.firstName} works`);
    res.send(user);

});

app.get('/api/boards', (_req, res: Response<Boards[]>) => {
    res.send(boards);
});


app.post('/api/boards', (_req, res: Response<NewBoard>) => {
    console.log(res);

});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});