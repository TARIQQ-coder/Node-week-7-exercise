import { Router } from "express";
import { checkSchema, matchedData, validationResult } from "express-validator";
import { createUserValidationSchema } from "../utils/validationSchema.mjs";
import { User } from "../mongoose/schema/User.mjs";

const router = Router();

// Create User
router.post("/", checkSchema(createUserValidationSchema), async(req,res) => {
  const errors = validationResult(req);

  if(!errors.isEmpty()){
    res.status(400).json({ errors: errors.array()})
  }

  const data = matchedData(req, {locations: ["body"]});
  console.log("Validated data:", data);
  
  try {
    const newUser = new User(data);
    const savedUser = await newUser.save();
    console.log("New saved User:", savedUser);

    res.status(201).send(savedUser)
  } catch (error) {
    res.status(500).json({message: "Cannot create new User", error: error.message})
  }
  
})

export default router;