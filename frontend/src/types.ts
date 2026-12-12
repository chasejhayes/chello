export type Position = "Manager" | "Team Leader" | "Junior" | "Dev" 


export interface UserProps {
  user: string;
  userRole: Position
}