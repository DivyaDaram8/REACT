import type { FC } from "react";

type userTypes = {
    name: string;
    age: number;
}


const User2 : FC<userTypes> = ({name, age}) => {
  return (
    <div>
        <h2>{name}</h2>
        <h2>{age}</h2>
    </div>
  )
}

export default User2