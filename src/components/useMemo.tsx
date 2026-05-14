import { useMemo, useState } from "react";
const items = Array.from({ length: 10000 }, (_, i) => `item ${i}`)
function UseMemo() {
    const [query, setQuery] = useState("");
    const [count, setCount] = useState(0)


    const filtered = useMemo(() => items.filter((item) => {

        for (let i = 0; i < 1000; i++) { }
        return item.toLowerCase().includes(query.toLocaleUpperCase())
    }), [query])

    return (
        <>
            <input
                placeholder="Search ...."
                value={query}
                onChange={(e) => setQuery(e.target.value)} />
            <button onClick={() => setCount(c => c + 1)}>Increment {count}</button>
            <p>Showing {filtered.length} Result</p>
        </>
    )
}

export default UseMemo