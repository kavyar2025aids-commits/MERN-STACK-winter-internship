import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    age: { type: Number, required: true },
    role: { type: String, default: 'student' }
});

const User = mongoose.model('User', userSchema);
export default User;