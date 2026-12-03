import {navigate} from "react-router-dom";

function ProductRoute(){
    const IsAuthenticated = false;
    
    if(!IsAuthenticated){
        return <navigate to="/login" replace />;
    }
    return children;
}export default ProductRoute;