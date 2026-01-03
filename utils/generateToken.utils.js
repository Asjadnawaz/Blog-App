import jwt from 'jsonwebtoken';

export const generateAccessToken = (userId) => {
    const token = jwt.sign({userId}, process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: process.env.JWT_ACCESS_EXPIRES_IN
        }
    );

    return token;
}



export const generateRefreshToken =  (userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET , {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN
    })

    return token;
}