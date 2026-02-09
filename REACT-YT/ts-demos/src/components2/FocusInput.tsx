import { useRef } from "react"

function FocusInput() {

    const InputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        InputRef.current?.focus();
    }
  return (
    <div>
        <input type="text" placeholder="Click btn to FOCUS" ref = {InputRef} />
        <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default FocusInput