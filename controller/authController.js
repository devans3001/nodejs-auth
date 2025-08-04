import bcrypt from "bcryptjs";
import { User } from "../mode/User.js";
import { AppError } from "../util/helper.js";
import jwt from "jsonwebtoken";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    // 1) Validate input
    if (!email || !password || !username) {
      throw new AppError(
        "Please provide email, password, and password confirmation",
        400
      );
    }

    //check for existing user
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });

    if (existingUser) {
      throw new AppError("User already exist", 409); //409 conflict
    }

    //hash password
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);

    //create a new user

    const newUser = await User.create({
      username,
      password: hashPassword,
      email,
    });

    newUser.password = "none-of-your-business";

    res.status(201).json({
      data: newUser,
      msg: "User created succesfuly",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message,
      message: "Some error occured try again",
    });
  }
}

export async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({
        error: "Input fields must not be empty",
      });

    //check if user exist in db

    const user = await User.findOne({ username }).select("+password");

    if (!user)
      res.status(404).json({
        error: "user dosnt exist. try to register first",
      });
console.log("pass",user.password);

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch)
      res.status(400).json({
        error: "no match",
      });

    //create jsontoken

    const accessToken = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        role: user.role,
      },
      process.env.JWT_KEY,
      { expiresIn: "1hr" }
    );

    res.status(200).json({
      success: true,
      msg: "Login Successful",
      accessToken,
      user
    });
  } catch (error) {
    console.error(error);
  }
}

export async function currentUser(req, res) {
  try {
    const id = req.params.username;

    const username = await User.findOne({ username: id });

    if (!username) throw new AppError("User not found", 404);

    res.status(201).json({
      msg: "user found",
      data: username,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: `Some error occured: ${error.message}` });
  }
}
