
// function User(props : {name: String; age: number;}) {
//   return (
//     <div>
//         <h2>{props.name}</h2>
//         <h2>{props.age}</h2>
//     </div>
//   )
// }


// function User({name, age} : {name: String, age: number}) {
//   return (
//     <div>
//         <h2>{name}</h2>
//         <h2>{age}</h2>
//     </div>
//   )
// }


// type userShape = {
//     name : String;
//     age : number;
// };

//or 

interface userShape {
    name : String,
    age : number;
}

function User({name, age} : userShape) {
  return (
    <div>
        <h2>{name}</h2>
        <h2>{age}</h2>
    </div>
  )
}


export default User
