import { useContext } from "react"
import { ProfileContext } from "../context/Profile/ProfileContext"
export default function Profile() {
    const { state: { user } } = useContext(ProfileContext)!
    if (!user) return null;
    const { username, email } = user
    console.log("Profile ReRender")
    return (
        <div>
            Welcome  <strong>{username}</strong>!
            <p>Email: <strong>{email}</strong></p>
        </div>
    )
}