import { useContext } from "react"
import { ProfileContext } from "../context/Profile/ProfileContext"

export default function EditProfile() {
    const { state: { user, loading }, dispatch } = useContext(ProfileContext)! // Non Null Assershion

    if (!user || loading) return <div>.... Loading</div>

    const { username, email } = user
    return (
        <div>
            <input
                value={username}
                onChange={(e) => { dispatch({ type: "UPDATE_USER", payload: { username: e.target.value } }) }}
                placeholder="Change Your Name"
            />

            <p>Current Role: <strong>{email}</strong></p>

            <input
                value={email}
                onChange={(e) => { dispatch({ type: "UPDATE_USER", payload: { email: e.target.value } }) }}
                placeholder="Change Your Role"
            />
        </div>
    )
}