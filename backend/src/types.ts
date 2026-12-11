type Position = "Manager" | "Team Leader" | "Junior" | "Dev";


interface User{
    firstName: string;
    lastName: string;
    position: Position;
}

export {User};