
import "./App.css";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import ProfileProvider from "./context/Profile/ProfileProvider";
// https://jsonplaceholder.typicode.com/users/1

function App() {

  return (
    <>
      <ProfileProvider>
        <Topbar />
        <Dashboard />
      </ProfileProvider>
    </>
  )
}



export default App;
