import type { Request, Response } from "express";

import data from "../data/user.json";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

const initialUsers: User[] = data;

export const getUsers = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    users: initialUsers,
  });
};

export const addUser = (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and password are required",
    });
  }

  const newUser: User = {
    id: initialUsers.length + 1,
    name,
    email,
    password,
  };

  initialUsers.push(newUser);

  res.status(201).json({
    success: true,
    message: "User added successfully",
    user: newUser,
  });
};
