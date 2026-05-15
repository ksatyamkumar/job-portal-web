// import User from "../models/user.model.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// export const register = async (req, res) => {
//   try {
//     const { fullname, email, phoneNumber, password, role } = req.body;
//     // checks all required filed are avilable or not
//     if (!fullname || !email || !phoneNumber || !password || !role) {
//       return res.status(404).json({
//         message: "Something is missing",
//         success: false,
//       });
//     }

//     const file = req.file;
//     const fileUri = getDataUri(file);
//     const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

//     // checking if any user already exist with the same email or not
//     const user = await User.findOne({ email });
//     if (user) {
//       return res.status(400).json({
//         message: "User already exist with this email",
//         success: false,
//       });
//     }

//     // hashing the pass to store in the database using bcrypt
//     const hashPass = await bcrypt.hash(password, 10); // 10 is salt val

//     // creatiing/storing User with hashpass
//     await User.create({
//       fullname,
//       email,
//       phoneNumber,
//       password: hashPass,
//       role,
//       profile: {
//         profilePhoto: cloudResponse.secure_url,
//       },
//     });

//     return res.status(201).json({
//       message: "Account created successfully",
//       success: true,
//     });
//   } catch (error) {
//     console.log(error);
//   }
// };

// export const login = async (req, res) => {
//   try {
//     const { email, password, role } = req.body;
//     // checks all required filed are avilable or not
//     if (!email || !password || !role) {
//       return res.status(404).json({
//         message: "Something is missing",
//         success: false,
//       });
//     }

//     // checking that with this email any user is present in the DB or not
//     let user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({
//         message: "Incorrect email",
//         success: false,
//       });
//     }

//     // after matching email here we matching pass
//     const isPassMatch = await bcrypt.compare(password, user.password);
//     if (!isPassMatch) {
//       return res.status(400).json({
//         message: "Incorrect password",
//         success: false,
//       });
//     }

//     // after all we are matching the role same as in DB or not
//     if (role != user.role) {
//       return res.status(400).json({
//         message: "Accout doesn't exist with current role",
//         success: false,
//       });
//     }

//     // creating token for the signin user
//     const tokenDate = {
//       userId: user._id,
//     };
//     const token = jwt.sign(tokenDate, process.env.SECRET_KEY, {
//       expiresIn: "1d",
//     });

//     // creating user to pass in the response
//     user = {
//       _id: user._id,
//       fullname: user.fullname,
//       email: user.email,
//       phoneNumber: user.phoneNumber,
//       role: user.role,
//       profile: user.profile,
//     };

//     return res
//       .status(200)
//       .cookie("token", token, {
//         maxAge: 1 * 24 * 60 * 60 * 1000,
//         httpsOnly: true,
//         sameSite: "strict",
//       })
//       .json({
//         message: `Welcome back ${user.fullname}`,
//         user,
//         success: true,
//       });
//   } catch (error) {
//     console.log(error);
//   }
// };

// export const logout = async (req, res) => {
//   try {
//     return res.status(200).cookie("token", "", { maxAge: 0 }).json({
//       message: "Logged out successfully",
//       success: true,
//     });
//   } catch (error) {
//     console.log(error);
//   }
// };

// export const updateProfile = async (req, res) => {
//   try {
//     const { fullname, email, phoneNumber, bio, skills } = req.body;

//     const file = req.file;

//     // cloudinarl ayega idhar
//     const fileUri = getDataUri(file);
//     const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

//     const userId = req.id;
//     let user = await User.findById(userId);
//     if (!user) {
//       return res.status(400).json({
//         message: "User not found",
//         success: false,
//       });
//     }

//     let skillsArray;
//     if (skills) {
//       skillsArray = skills.split(",");
//     }

//     if (fullname) user.fullname = fullname;
//     if (email) user.email = email;
//     if (phoneNumber) user.phoneNumber = phoneNumber;
//     if (bio) user.profile.bio = bio;
//     if (skills) user.profile.skills = skillsArray;

//     // resume comes later here ... I
//     if (cloudResponse) {
//       user.profile.resume = cloudResponse.secure_url; // save the cloudinary ury
//     }

//     await user.save();

//     user = {
//       _id: user._id,
//       fullname: user.fullname,
//       email: user.email,
//       phoneNumber: user.phoneNumber,
//       role: user.role,
//       profile: user.profile,
//     };

//     return res.status(200).json({
//       message: `Profile updated successfully`,
//       user,
//       success: true,
//     });
//   } catch (error) {
//     console.log(error);
//   }
// };


import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;
         
        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        // const file = req.file;
        // const fileUri = getDataUri(file);
        // const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

        

        let cloudResponse;

if (req.file) {
    const fileUri = getDataUri(req.file);
    cloudResponse = await cloudinary.uploader.upload(fileUri.content);
}

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: 'User already exist with this email.',
                success: false,
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile:{
    profilePhoto: cloudResponse?.secure_url || "",
}
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        };
        // check role is correct or not
        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exist with current role.",
                success: false
            })
        };

        const tokenData = {
            userId: user._id
        }
        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpsOnly: true, sameSite: 'strict' }).json({
            message: `Welcome back ${user.fullname}`,
            user,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully.",
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        
        // const file = req.file;
        // // cloudinary ayega idhar
        // const fileUri = getDataUri(file);
        // const cloudResponse = await cloudinary.uploader.upload(fileUri.content);


        let cloudResponse;

if(req.file){
    const fileUri = getDataUri(req.file);
    // cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
    resource_type: "raw"
});
}



        let skillsArray;
        if(skills){
            skillsArray = skills.split(",");
        }
        const userId = req.id; // middleware authentication
        let user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({
                message: "User not found.",
                success: false
            })
        }
        // updating data
        if(fullname) user.fullname = fullname
        if(email) user.email = email
        if(phoneNumber)  user.phoneNumber = phoneNumber
        if(bio) user.profile.bio = bio
        if(skills) user.profile.skills = skillsArray
      
        // resume comes later here...
        if(cloudResponse){
            user.profile.resume = cloudResponse.secure_url // save the cloudinary url
            // user.profile.resumeOriginalName = file.originalname // Save the original file name
            user.profile.resumeOriginalName = req.file.originalname
        }


        await user.save();

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).json({
            message:"Profile updated successfully.",
            user,
            success:true
        })
    } catch (error) {
        console.log(error);
    }
}