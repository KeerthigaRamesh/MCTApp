// googleAuthConfig.js

export const googleAuthConfig = {
  issuer: 'https://accounts.google.com',
  clientId: '586965126967-3adpvcvrj77460592p14t8jbi5m3onr1.apps.googleusercontent.com',
  redirectUrl: 'com.yourapp:/oauth2redirect/google', // this must match the scheme in Android/iOS
  scopes: ['openid', 'profile', 'email'],
  serviceConfiguration: {
    authorizationEndpoint: 'https://accounts.google.com/o/oauth2/auth',
    tokenEndpoint: 'https://oauth2.googleapis.com/token',
  },
};
