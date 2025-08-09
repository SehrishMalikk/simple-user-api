// src/controllers/user.controller.ts
import { Request, Response } from "express";
import { users, User } from "../models/user.model";

export const registerUser = (req: Request, res: Response) => {
  // extract name, email, password from the request body
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  // basic validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required." });
  }

  // check if user with same email exists
  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(409).json({ message: "Email already in use." });
  }

  // create a simple id and new user object
  const newUser: User = {
    id: Date.now().toString(), // simple unique id for learning
    name,
    email,
    password // in real app: hash this before saving
  };

  // save to the in-memory array
  users.push(newUser);

  // respond back but do not send the password in the response
  const { password: _p, ...userSafe } = newUser;
  return res.status(201).json({ message: "User created successfully", user: userSafe });
};
