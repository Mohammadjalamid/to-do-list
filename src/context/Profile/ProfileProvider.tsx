import { ProfileContext, initialUserState } from "./ProfileContext"
import { useEffect, useReducer } from "react";
import profileReducer from "./ProfileReducer";

type Props = {
    children: React.ReactNode
}

function ProfileProvider({ children }: Props) {
    // const [username, setUserName] = useState<string>("Mohammed");
    // const [role, setRole] = useState<string>("Admin")

    // const defaultRole = "Admin";



    const [state, dispatch] = useReducer(profileReducer, initialUserState)
    useEffect(() => {
        dispatch({ type: "FETCH_START" });
        fetch("https://jsonplaceholder.typicode.com/users/1")
            .then(res => res.json())
            .then(data => dispatch({ type: "FETCH_SUCCESS", payload: data }))
            .catch(error => dispatch({ type: "FETCH_ERROR", error: error.message }))
    }, [])
    return (
        <ProfileContext.Provider
            value={{ state, dispatch }}
        >
            {children}
        </ProfileContext.Provider>
    )
}

export default ProfileProvider