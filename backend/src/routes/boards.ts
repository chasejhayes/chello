import express, {type Response }from 'express';
import type { Board, NewBoard } from '../types.ts';
import boardService from '../services/boardService.ts';


const router = express.Router();

router.get('/', (_req, res: Response<Board[]>) => {
    const data = boardService.getBoards();
    res.send(data);
});

router.get('/:id', (req, res) => {
    const board = boardService.findById(String(req.params.id));
    if(board){
        res.send(board);
    } else {
        res.sendStatus(404);
    }
});


router.post('/', (_req, res: Response<NewBoard>) => {
    console.log(res);

});


export default router;