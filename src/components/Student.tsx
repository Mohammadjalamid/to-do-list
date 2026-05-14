import { useState, useEffect } from "react";
type User = {
    id: number,
    name: string,
    username: string,
    email: string
}
function Studnet() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const interval = setInterval(() => {
            fetch("https://jsonplaceholder.typicode.com/users/1")
                .then((res) => res.json())
                .then((data) => {
                    setUser(data)
                })

        }, 1000);
        return () => {
            clearInterval(interval)
        }
    }, [])

    useEffect(() => {
        console.log("user", user)
        if (user) {
            setLoading(false)
        }
    }, [user])
    useEffect(() => {
        if (user?.email) {
            if (user?.email.includes("gmail.com")) {
                console.log("Email is valid")
            } else {
                console.log("Email is invalid")
            }
        }
    }, [user?.email])
    if (loading) {
        return <div>Loading ...</div>
    }
    return (
        <>
            <h1>{user?.id}</h1>
            <p>{user?.name}</p>
            <p>{user?.email}</p>
        </>
    );
}

export default Studnet