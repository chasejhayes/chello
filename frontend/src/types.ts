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
    tasks: string[];
} 

export interface Board extends NewBoard{
    id: string;
}
