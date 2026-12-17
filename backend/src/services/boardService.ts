import { boards } from "../data.ts";
import type { Board, NewBoard } from "../types.ts";

const boardsData: Board[] = boards;

const getBoards = (): Board[] => {
    return boardsData;
};

const addBoard = (addedBoard: NewBoard): Board => {

    const newBoard = {
        id: Math.random().toString(36).substring(2, 10),
        ...addedBoard
    };

    boardsData.push(newBoard);
    return newBoard;
    
};

const findById = (id: string): Board | undefined => {
    const singleBoard = boardsData.find(d => d.id === id);
    return singleBoard;
};

export default {
    getBoards,
    findById,
    addBoard
};