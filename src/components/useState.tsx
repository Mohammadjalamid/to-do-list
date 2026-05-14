import { useState } from "react";

function UseState() {
  const [counter, setCounter] = useState(0);
  const [likeButton, setLikeButton] = useState(false);
  const handleLikeButton = () => {
    setLikeButton(!likeButton)
  }

  const handleClick1 = () => {
    console.log(`Before SetState`, counter);
    // Trigger Render | No Blocking Actions | Aysncronis
    setCounter(5);
    // القيمة بتطلع قبل الريندر
    console.log(`After SetState`, counter);
  }

  // Bahver + Prev State
  const handleClick2 = () => {
    // prev : القيمة الحالية
    // CollBack Function in Rendring | Commit Phise
    setCounter((current) => {
      const newValue = current + 1;
      console.log("NewValue", newValue)
      return newValue
    })
  }

  const [student, setStudent] = useState({
    name: "mohammed",
    age: 21,
    city: "Ibb"
  })

  const handleButtonIncrumentAge = () => {


    setStudent({ ...student, age: student.age + 1 })
    setStudent(prev => ({ ...prev, age: prev.age + 1 }))
  }
  return (
    <>
      <h1 onClick={handleClick1}>Hello Word</h1>
      <button onClick={handleClick2}></button>
      <button onClick={handleLikeButton}>{likeButton ? "🤍 Liked" : "🧡 Like"}</button>
      <h1>{student.name}</h1>
      <p>{student.age}</p>
      <p>{student.city}</p>
      <button onClick={handleButtonIncrumentAge}>Increment Age</button>
    </>
  );
}

export default UseState;
