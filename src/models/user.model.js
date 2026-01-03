import mongoose, {Schema, model} from 'mongoose';
import bcrypt from 'bcrypt';


const userSchema = new Schema({

    name: {
        type: String,
        required: true,
    }, 
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    }, 
    role: {
        type: String,
        enum : ['user', 'admin'],
        default: 'user'
    },
    isBlocked: {
        type: Boolean,
        default: false
    },
    refreshToken: {
        type: String
    },
    otp: {
        type: String,
    },
    otpExpiry: {
        type: Date
    },
    profile: {
        type: String,
    }, 
    banner: {
        type: String,
    },
}, {timestamps: true});


userSchema.pre('save', async function(next){
    if(this.isModified('password')) {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } else {
        next();
    }
 }
)

userSchema.methods.matchPassword = async function (enteredPassword){
    return await bcrypt.compare(enteredPassword, this.password)
}

const User = model('user', userSchema);

export {
    User
}