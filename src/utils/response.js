const RESPONSE_MESSAGES = {
    ALREADY_EXISTS: (message) => `${message} is already exists!`,
    CREATED:(message) => `${message} created successfully!`,
    UPDATED:(message) => `${message} updated successfully!`,
    RETRIEVE:(message) => `${message} retrieve successfully!`,
    DELETED:(message) => `${message} deleted successfully!`,
    NOT_FOUND:(message) => `${message} not found!`,
    UNAVAILABLE:(message) => `${message} you are trying to buy is currently unavailable!`,
    LOGIN_SUCCESS: `Logged in successfully!`,
    INVALID_CREDENTIALS: `Invalid email or password!`,
     UNAUTHORIZED: `You are not authorized to access this resource!`,
}

 export {
    RESPONSE_MESSAGES
  };