import { useCallback, useEffect, useState } from "react";

function UseCallback() {

    const [count, setCount] = useState(0)

    const handleCount = useCallback(() => {
        setCount(c => c + 1)
    }, [])

    useEffect(() => {
        handleCount()
    }, [handleCount]);
    return (
        <>
            <div>Count {count}</div>
        </>
    )
}


export default UseCallback;