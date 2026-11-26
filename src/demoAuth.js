const DEMO_AUTH_KEY = "shopping-cart-demo-authenticated";

export const isDemoAuthenticated = () => {
  try {
    return sessionStorage.getItem(DEMO_AUTH_KEY) === "true";
  } catch (error) {
    console.error("Unable to read demo login session.", error);
    return false;
  }
};

export const setDemoAuthenticated = isAuthenticated => {
  sessionStorage.setItem(DEMO_AUTH_KEY, isAuthenticated ? "true" : "false");
};
