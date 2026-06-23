import { useEffect, useState } from 'react';
import { setUser } from '../utils/auth';

const MainWrapper = ({ children }) => {
    // Initialize the 'loading' state variable and set its initial value to 'true'
    const [loading, setLoading] = useState(true);

    // Define a useEffect hook to handle side effects after component mounting
    useEffect(() => {
        let mounted = true;

        const handler = async () => {
            setLoading(true);
            try {
                await setUser();
            } catch (error) {
                console.error("MainWrapper setUser error:", error);
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        handler();
        return () => {
            mounted = false;
        };
    }, []);

    // Render content conditionally based on the 'loading' state
    return <>{loading ? null : children}</>;
};

export default MainWrapper;
