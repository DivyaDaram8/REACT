import type { AdminTypes } from "../types"

type AdminInfoProps = {
    admin : AdminTypes;
} 

const AdminInfo = ({admin} : AdminInfoProps) => {
  return (
    <div>
        <hr />
        <h1>Admin</h1>
        <h3>{admin.name}</h3>
        <h3>{admin.lastlogin.toLocaleString()}</h3>
        <h3>{admin.id}</h3>
    </div>
  )
}

export default AdminInfo;