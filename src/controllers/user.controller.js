import ApiError from "../../utils/apiError.utils.js";
import ApiResponse from "../../utils/apiResponse.utils.js";
import { generateAccessToken, generateRefreshToken } from "../../utils/generateToken.utils.js";
import transporter from "../config/nodemailer.config.js";
import { User } from "../models/user.model.js";

const createUser = async (req, res) => {
  

    
    const {name, email, password, role} = req.body;
    const profileURL = (req.files)? req.files?.profile[0].path : "";
    const bannerURL = (req.files)? req.files?.banner[0].path : "";

    

    const userFound = await User.findOne({email});

    if(userFound) {
      throw new ApiError(409, "User already exist with this email")
    }

    const newUser = new User({
      name,
      email,
      password,
      role,
      profile: profileURL,
      banner: bannerURL
    });

    const refreshToken = generateRefreshToken(newUser._id);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30 * 1000 // 30 days
    });

    newUser.refreshToken = refreshToken;

    await newUser.save();



    await transporter.sendMail({
    from: `Blog App <${process.env.SENDER_EMAIL}>`,
    to: email,
    subject: "Welcome to Blog App",
    text: "Hello world?", // Plain-text version of the message
    //beautiful welcome email template
    html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
      <h2>Welcome to Blog App!</h2>
      <p>Hello ${name},</p>
      <p>We're excited to have you on board.</p>
      <p>Best regards,<br>The Blog App Team</p>
    </div>`, // HTML version of the message
  });

  const accessToken = generateAccessToken(newUser._id);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.JWT_REFRESH_SECRET === "production",
    sameSite: "lax",
    maxAge: 60 * 30 * 1000
  });
  
  res.status(201).json(new ApiResponse(201, "User Created Successfully"))
  
  
} 

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(404, "invalid email or password");
    }

    const isPasswordMatched = await user.matchPassword(password);

    if (!isPasswordMatched) {
        throw new ApiError(404, "invalid email or password");
    }

    const refreshToken = generateRefreshToken(user._id);

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30 * 1000 // 30 days
    });
    user.refreshToken = refreshToken;
    await user.save();

    const accessToken = generateAccessToken(user._id);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 30 * 1000 // 30 minutes
    });
    res.status(200).json(new ApiResponse(200, "User Logged In Successfully"));
    
}
export {
    createUser,
    loginUser
}