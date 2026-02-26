import mongoose from 'mongoose';

const TodoSchems = new mongoose.Schema({
    title: {type: String, required: true, default: "Hey Baby"},
    desc: String,
    isDone: Boolean,
    days: Number
});

export const Todo = mongoose.model('Todo', TodoSchems);