import UserContext from "./UserContext";
import Profile from "./Profile";
import "./App.css";

function App() {
  const username = "John";

  return (
    <UserContext.Provider value={username}>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;