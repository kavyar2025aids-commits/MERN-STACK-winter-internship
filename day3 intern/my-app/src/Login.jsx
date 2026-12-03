import { useNavigate } from "react-router-dom";
function login(){
    const navigate=useNavigate();
    function handleLogin(){
        navigate("/attendance");
    }
    return(
        <div>
            <h1>Student login</h1>
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}