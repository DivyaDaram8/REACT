import {useState} from "react";

type formTypes = {
    name: string,
    email: string,
}

function ContactForm() {
    const [formData, setFormData] = useState<formTypes>({
        name: "",
        email: ""
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = e.target;
        setFormData((prev) => (
            {
                ...prev, [name] : value
            }
        ))
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        console.log("Form submitted:" ,formData);
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>Name:
                <input type="text" name="name" value={formData.name} onChange={handleChange}/>
            </label>
             <label>Email:
                <input type="email" name="email" value={formData.email} onChange={handleChange}/>
            </label>
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default ContactForm