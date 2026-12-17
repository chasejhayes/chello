import express, {type Response }from 'express';
import type { User } from '../types.ts';
import { user } from '../data.ts';


const router = express.Router();


router.get('/', (_req, res: Response<User>) => {
    console.log(`get User: ${user.firstName} works`);
    res.send(user);

});

export default router;