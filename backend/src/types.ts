type Position = "Manager" | "Team Leader" | "Junior" | "Dev";


export interface User{
    firstName: string;
    lastName: string;
    position: Position;
}

