import {useAuth} from './context/AuthContext.jsx';
import {Navigate} from 'react-router-dom';

function ProtectedRoute ({children}) {
    const {token} = useAuth();
    return(
        <>
            {token && children}
            {!token && <Navigate to='/auth/login'></Navigate>}
        </>
    )
}

export default ProtectedRoute;