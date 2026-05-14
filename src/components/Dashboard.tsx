import { useContext } from "react";
import EditProfile from "./EditProfile";

import { ProfileContext } from "../context/Profile/ProfileContext"
export default function Dashboard() {
    const { state: { user, loading } } = useContext(ProfileContext)!
    if (!user || loading) return <div>... Loading</div>
    const { username } = user
    return (
        <main>
            <p>Curent User: <strong>{username}</strong></p>
            <EditProfile />
        </main>

    )
}