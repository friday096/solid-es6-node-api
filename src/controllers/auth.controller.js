import * as userService from "../services/user.service.js";


export const createUser = async (req, res, next) => {
  try {
    const result = await userService.createUser(req.body);

    res.status(result.httpStatus).json({
        message: result.message || RESPONSE_MESSAGES.SUCCESS,
        status: result.status || RESPONSE_STATUS.SUCCESS,
        token: result.token || null, // Include token only if available
      });




  } catch (error) {
    next(error); // send to error middleware
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const result = await userService.loginUser(req.body);

    res.status(result.httpStatus).json({
        message: result.message || RESPONSE_MESSAGES.SUCCESS,
        status: result.status || RESPONSE_STATUS.SUCCESS,
        token: result.token || null, // Include token only if available
      });

  } catch (error) {
    next(error); // send to error middleware
  }
};


export const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();

    return res.status(200).json({
      success: true,
      data: users,
    });

  } catch (error) {
    next(error);
  }
};


export const getUser = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {
    next(error);
  }
};


export const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });

  } catch (error) {
    next(error);
  }
};


export const deleteUser = async (req, res, next) => {
  try {
    const user = await userService.deleteUser(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};
