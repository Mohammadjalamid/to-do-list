import { useRef, useState, type FormEvent } from "react";

function UseRef() {
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    // console.log(nameRef.current?.value, emailRef.current?.value)
    const [error, setError] = useState(false)


    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        const nameValue = nameRef.current?.value.trim() || "";
        const emailValue = emailRef.current?.value.trim() || ""
        if (nameValue === "" || emailValue === "") {
            setError(true)
        } else {
            setError(false)
        }
    }
    return (
        <>
            <form action="" onSubmit={handleSubmit}>
                <input ref={nameRef} type="text" placeholder="Enter Your Name" />
                <br />
                <input ref={emailRef} type="text" placeholder="Enter Your Email" />
                <br />
                {error && <p>Please enter a name and Email</p>}
                <button type="submit">Submit</button>
            </form>
        </>
    )

}


export default UseRef