import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema=new mongoose.Schema(
    {
       fullName:{
        type:String,
        required:true,
       } ,
       email:{
        type:String,
        required:true,
        unique:true,
       },
       password:{
        type:String,
        required:true,
        minlength:6,
       },
       bio:{
        type:String,
        default:"",
    },
    profilePic:{
type:String,
default:"",
    },
    nativeLanguage:{
        type:String,
        default:"",
    },
    learningLanguage:{
type:String,
default:"",
    },
    location :{
        type:String,
        deafault:"",
    },
    isOnboarded:{
        type:Boolean,
        default:false,
    },
    friends:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        }
    ]
       },{timestamps:true}
    
);
//Once the user is about to be saved,this will run and chnage the password to hashed form
userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();//if user is tring to update something else other than passwrod the dont hash the password again
    try{
        const salt=await bcrypt.genSalt(10);
        this.password=await bcrypt.hash(this.password,salt);
        next();

    }catch(error){
        next(error);
    }
} );
userSchema.methods.matchPassword=async function (enteredPassword){
    const isPasswordCorrect=await bcrypt.compare(enteredPassword,this.password);
    return isPasswordCorrect;
}
const User=mongoose.model("User",userSchema);


export default User;
