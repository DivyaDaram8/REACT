import { useRef, useState } from "react";

type dataTypes = {
    name: string;
    email: string;
    password: string;
}
function Form() {
    const [data, setData] = useState<dataTypes>({
        name : '',
        email : '',
        password : '',
    });

    const name = useRef<HTMLInputElement>(null);
    const email = useRef<HTMLInputElement>(null);
    const password = useRef<HTMLInputElement>(null);

const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nameVal = name.current!.value;
        const emailVal = email.current!.value;
        const passwordVal = password.current!.value;

        setData({
            name: nameVal,
            email: emailVal,
            password: passwordVal,
        });
    }

  return (
    <div>
        <h2>Form</h2>
        <form  onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter name" ref={name}  />
            <input type="text" placeholder="Enter email" ref={email}  />
            <input type="text" placeholder="Enter password" ref={password} />
            <button type= 'submit'>Submit</button>
        </form>
        <section>
            <h3>Name: {data.name}</h3>
            <h3>Email: {data.email}</h3>
            <h3>Password: {data.password}</h3>
        </section>
    </div>
  );
}

export default Form;