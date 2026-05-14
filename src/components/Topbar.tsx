import Profile from "./Profile"


export default function Topbar() {
    console.log("Topbar ReRender")
    return (
        <header>
            <h3>Welcome To My App</h3>
            <Profile />
        </header>
    )
}