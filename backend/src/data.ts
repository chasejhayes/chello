import type { User, Board } from "./types.ts";


export const user: User =
{
    firstName: "Chase",
    lastName: "Hayes",
    position: "Junior"
};

export const boards: Board[] = [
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
        tasks: ["Feed cats", "Bath snake", "break up with gf"],
        id: "jroi32344"
    },

];
