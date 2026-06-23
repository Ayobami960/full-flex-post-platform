// Import the 'Navigate' component from the 'react-router' library.
import { Navigate } from 'react-router';

// Import the 'useAuthStore' function from a custom 'auth' store.
import { useAuthStore } from '../store/auth';

// Define the 'PrivateRoute' component as a functional component that takes 'children' as a prop.
const PrivateRoute = ({ children }) => {

    // Use the 'useAuthStore' hook to check the user's authentication status.
    const loggedIn = useAuthStore((state) => state.allUserData !== null);

    // Conditionally render the children if the user is authenticated.
    // If the user is not authenticated, redirect them to the login page.
    return loggedIn ? <>{children}</> : <Navigate to="/login" />;
};

// Export the 'PrivateRoute' component to make it available for use in other parts of the application.
export default PrivateRoute;
