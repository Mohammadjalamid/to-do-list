import { useState } from "react"
import Student from "./Student"


function useEffect() {
    const [showStudent, setShowStudent] = useState(true)

    const toggleStudent = () => {
        setShowStudent(!showStudent)
    }
    return (
        <>
            <button onClick={toggleStudent}>Toggle Student</button>
            {showStudent && <Student />}
        </>
    )
}

export default useEffect