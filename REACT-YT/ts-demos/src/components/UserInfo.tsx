import type {Usertypes} from '../types';

type userInfoProp = {
    user : Usertypes;
}

const UserInfo : React.FC<userInfoProp> = ({user}) => {
  return (
    <div>
      <h1>User</h1>
        <h2>{user.name}</h2>
        <h2>{user.id}</h2>
        <h2>{user.email}</h2>
    </div>
  )
}

export default UserInfo