import useLocalStorage from "../hooks/useLocalStorage"

function CustomHook() {
    const { value: username, setValue: setUserName } = useLocalStorage("username", "")
    const { value: email, setValue: setEmail } = useLocalStorage("email", "")


    const handlaUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Set username 
        setUserName(e.target.value)
    }
    const handlaEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Set Email 
        setEmail(e.target.value)
    }


    return (
        <>
            <div>
                <input type="text" placeholder="Username" value={username} onChange={handlaUsernameChange} />
                <input type="text" placeholder="Email" value={email} onChange={handlaEmailChange} />
            </div>
        </>
    )
}

export default CustomHook;