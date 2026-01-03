import {body, validationResult} from "express-validator";
import ApiError from "../../utils/apiError.utils.js";

const createUserValidation = [
    body("name")
    .notEmpty()
    .withMessage("Name is Required")
    .isLength({min: 3})
    .withMessage("Name must be at least 3 Characters long"),

    body("email")
    .notEmpty()
    .withMessage("Email is Required")
    .isEmail()
    .withMessage("Invalid Email Format"),

    body("password")
    .notEmpty()
    .withMessage("Password is Required")
    .isLength({min: 6})
    .withMessage("Password at least 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/)
    .withMessage("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),
];

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        throw new ApiError(400, "Validation Error", errors.array());
    }

    next();
}

export {
    createUserValidation,
    validate
}