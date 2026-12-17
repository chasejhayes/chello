type Position = "Manager" | "Team Leader" | "Junior" | "Dev";


export interface User{
    firstName: string;
    lastName: string;
    position: Position;
}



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




