import express, {type Response }from 'express';
import type { Board } from '../types.ts';
import boardService from '../services/boardService.ts';
import { parseNewBoardSchema } from '../utils.ts';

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


router.post('/', (req, res) => {
    try {
        const newBoardEntry = parseNewBoardSchema(req.body);
        const addedBoard = boardService.addBoard(newBoardEntry);
        res.json(addedBoard);
    } catch (error: unknown) {
        let errorMessage = 'Something went wrong.';
        if( error instanceof Error){
            errorMessage += ' Error: ' + error.message;
        }
        res.status(400).send(errorMessage);
    }
});

// router.post('/', (req, res: Response<NewBoard>) => {
//     const {name, creator, dueDate, urgent, tasks } = req.body;
//     const addedBoard = boardService.addBoard({
//         name,
//         creator,
//         dueDate,
//         urgent,
//         tasks
//     });
//     res.json(addedBoard);
//     console.log(res);

// });


// export interface NewBoard{
//     name: string;
//     creator: string;
//     dueDate: string;
//     urgent: boolean;
//     tasks: string[];
// }



export default router;