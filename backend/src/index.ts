import 'dotenv/config';
import express, {type Response} from 'express';
const app = express();
import type {User} from './types.ts';

app.use(express.json());

const PORT = process.env.PORT;
console.log(PORT);


const user: User = 
    {
        firstName: "Chase",
        lastName: "Hayes",
        position: "Junior"
    };

app.get('/api/user', (_req, res: Response<User>) => {
    console.log(`get User: ${user.firstName} works`);
    res.send(user);

});



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});