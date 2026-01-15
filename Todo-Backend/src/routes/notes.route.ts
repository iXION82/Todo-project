import express from "express";
import { Note } from "../models/notes.model.js";
import { stringify } from "node:querystring";
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await Note.find({});
        res.status(200).json(data);
    } catch (error:unknown) {
        if (error instanceof Error) {
            res.status(500).json({ message: error.message });
        } else {
            res.status(500).json({ message: "Unknown Error Occured" });
        }
    }
});
router.post('/', async (req, res) => {
    try {
        const note = await Note.create(req.body);
        res.status(201).json(note);
    } catch (error: unknown) {
        if (error instanceof Error) {
            res.status(500).json({ message: error.message });
        } else {
            res.status(500).json({ message: "Unknown Error Occured" });
        }
    }
});
router.put('/:id',async(req,res)=>{
    try{
        const id=req.params.id;
        const note = await Note.findByIdAndUpdate(id,req.body);
        const updatedNote = await Note.findById(id);
        res.status(200).json(updatedNote);
    }catch(error:unknown){
        if (error instanceof Error) {
            res.status(500).json({ message: error.message });
        } else {
            res.status(500).json({ message: "Unknown Error Occured" });
        }
    }
});
router.delete('/delete/:id',async(req,res)=>{
    try{
        const id=req.params.id;
        const note = await Note.findByIdAndDelete(id);
        if(!note){
            res.status(404).json({message:"Data Not Found"});
        }
        res.status(200).json({message:"Data deleted"});
    }catch(error:unknown){
        if (error instanceof Error) {
            res.status(500).json({ message: error.message });
        } else {
            res.status(500).json({ message: "Unknown Error Occured" });
        }
    }
});
export default router;