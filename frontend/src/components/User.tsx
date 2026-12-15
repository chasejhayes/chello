import type { UserProps } from "../types"

export const UserInfo = ({ user, userRole }: UserProps) => {

  return (
    <div>
      <p>{user}</p>
      <p>{userRole}</p>
    </div>
  )

}
