type Position = "Manager" | "Team Leader" | "Junior" | "Dev";


export interface User{
    firstName: string;
    lastName: string;
    position: Position;
}

// Postman test json
// {
//     "name": "test",
//     "creator": "test",
//     "dueDate": "10/19/2012",
//     "urgent": false,
//     "tasks": ["a", "b", "c"]
// }



export interface NewBoard{
    name: string;
    creator: string;
    dueDate: string;
    urgent: boolean;
    tasks: string[];
}

export interface Board extends NewBoard{
    id: string;
}




