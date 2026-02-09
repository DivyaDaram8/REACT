import type { ReactNode } from "react"

interface userSh {
    children : ReactNode
}

function User1({children} : userSh) {
  return (
    <div>{children}</div>
  )
}

export default User1