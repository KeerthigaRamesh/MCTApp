import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { useEffect, useState } from 'react';

export default function useGoogleAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    GoogleSignin.configure({ 
        webClientId:"586965126967-frjan9ckc4d3ukpfbvj36jueep5634oe.apps.googleusercontent.com",
      offlineAccess: true,
    });

    checkCurrentUser();
  }, []);

  const checkCurrentUser = async () => {
    try {
      const isSignedIn = await GoogleSignin.isSignedIn();
      if (isSignedIn) {
        const currentUser = await GoogleSignin.getCurrentUser();
        setUser(currentUser);
      }
    } catch (error) {
      console.error('Check user error:', error);
    }
  };

  const signIn = async () => {
    try {
      setLoading(true);
      setError(null);

      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      setUser(userInfo);

      const tokens = await GoogleSignin.getTokens();
      console.log('ID Token:', tokens.idToken);
    } catch (error) {
      setError(error.message);
      console.error('Sign-in error:', error);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return { user, loading, error, signIn, signOut };
}
