import Navbar from "./Navbar";

type Props = {
  header: string;
};
function Propss({ header }: Props) {
  const handelAlart = () => {
    return alert("الأب استلم رسلة الأبن");
  };
  return (
    <>
      {/* تحكم فب المكون incapcluted */}
      <Navbar header={header} onButtonClick={handelAlart} />
    </>
  );
}
export default Propss;

// import "./App.css";

// function App() {
//   const isLoginIn = false;
// التحكم المشروط
//   return (
//     <div>
//       <h1>Hello World</h1>
//       {isLoginIn ? <h1>Login In</h1> : null}
//     </div>
//   );
// }
// export default App;
