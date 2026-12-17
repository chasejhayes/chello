import { boards } from "../data.ts";
import type { Board } from "../types.ts";

const boardsData: Board[] = boards;

const getBoards = (): Board[] => {
    return boardsData;
};

const addBoard = () => {
    return null;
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