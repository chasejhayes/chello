export type Position = "Manager" | "Team Leader" | "Junior" | "Dev" | null


export interface UserProps {
  user: string;
  userRole: Position | null
}


export interface NewBoard{
    name: string;
    creator: string;
    dueDate: string;
    urgent: boolean;
    tasks?: string[];
} 

export interface NewBoardProps{
  boards: Board[],
  setBoards: React.Dispatch<React.SetStateAction<Board[]>>
}

export interface Board extends NewBoard{
    id: string;
}


export interface User {
  firstName: string;
  lastName: string,
  position: Position | null
}


