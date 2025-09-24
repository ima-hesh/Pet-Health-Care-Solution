import { createContext, useContext, useReducer, useEffect } from 'react';
import { authAPI } from '../utils/apiService';

const UserContext = createContext();

const initialState = {
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: !!localStorage.getItem('token'),
    loading: true,
    error: null
};

const userReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN_START':
            return {
                ...state,
                loading: true,
                error: null
            };
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token,
                isAuthenticated: true,
                loading: false,
                error: null
            };
        case 'LOGIN_FAILURE':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: action.payload
            };
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: null
            };
        case 'UPDATE_USER':
            return {
                ...state,
                user: action.payload,
                loading: false
            };
        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload
            };
        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload,
                loading: false
            };
        case 'CLEAR_AUTH':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: null
            };
        case 'REGISTER_SUCCESS':
            return {
                ...state,
                loading: false,
                error: null
            };
        default:
            return state;
    }
};

export const UserProvider = ({ children }) => {
    const [state, dispatch] = useReducer(userReducer, initialState);

    // Check if user is already logged in on app start
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            console.log('UserContext: Checking auth with token:', token ? 'exists' : 'none');

            if (token) {
                try {
                    dispatch({ type: 'SET_LOADING', payload: true });
                    console.log('UserContext: Fetching current user...');
                    const user = await authAPI.getCurrentUser();
                    console.log('UserContext: User fetched successfully:', user);
                    dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
                } catch (error) {
                    console.error('UserContext: Auth check failed:', error);
                    console.error('UserContext: Error details:', {
                        message: error.message,
                        response: error.response?.data,
                        status: error.response?.status
                    });

                    // Check if it's a JWT validation error
                    if (error.response?.data?.message?.includes('authentication') &&
                        error.response?.data?.message?.includes('null')) {
                        console.log('UserContext: JWT token validation failed - clearing auth');
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        dispatch({ type: 'CLEAR_AUTH' });
                    } else {
                        // For other errors, also clear auth to be safe
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        dispatch({ type: 'CLEAR_AUTH' });
                    }
                }
            } else {
                console.log('UserContext: No token found, setting loading to false');
                dispatch({ type: 'SET_LOADING', payload: false });
            }
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            dispatch({ type: 'LOGIN_START' });
            console.log('UserContext: Attempting login...');
            const response = await authAPI.login(email, password);
            console.log('UserContext: Login response:', response);
            localStorage.setItem('token', response.token);
            dispatch({ type: 'LOGIN_SUCCESS', payload: response });
            const result = { success: true, user: response.user };
            console.log('UserContext: Login successful, user:', response.user);
            return result;
        } catch (error) {
            console.error('UserContext: Login failed:', error);
            dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
            return { success: false, error: error.message };
        }
    };

    const register = async (userData) => {
        try {
            console.log('UserContext: Starting registration...');
            dispatch({ type: 'SET_LOADING', payload: true });
            const response = await authAPI.register(userData);
            console.log('UserContext: Registration successful, clearing auth state');
            dispatch({ type: 'REGISTER_SUCCESS' });
            return { success: true, user: response.user };
        } catch (error) {
            console.error('UserContext: Registration failed:', error);
            dispatch({ type: 'SET_ERROR', payload: error.message });
            return { success: false, error: error.message };
        }
    };

    const logout = async () => {
        try {
            // Call backend logout API
            await authAPI.logout();
        } catch (error) {
            console.error('Logout API error:', error);
            // Continue with logout even if API call fails
        } finally {
            // Always clear local storage and update state
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            dispatch({ type: 'LOGOUT' });
        }
    };

    const updateProfile = async (userData) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });
            const updatedUser = await authAPI.updateProfile(userData);
            dispatch({ type: 'UPDATE_USER', payload: updatedUser });
            return { success: true, user: updatedUser };
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.message });
            return { success: false, error: error.message };
        }
    };

    const value = {
        ...state,
        login,
        register,
        logout,
        updateProfile
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}; 