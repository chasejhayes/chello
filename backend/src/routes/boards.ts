import express, {type Response }from 'express';
import type { Board, NewBoard } from '../types.ts';
import { boards } from '../data.ts';


const router = express.Router();

router.get('/', (_req, res: Response<Board[]>) => {
    res.send(boards);
});


router.post('/', (_req, res: Response<NewBoard>) => {
    console.log(res);

});


export default router;