// src/models/user.model.ts
// This file defines a User type and a simple in-memory store for learning.

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // later we will hash this; for now it's plain for learning
}

// A simple in-memory array to hold users while we learn.
// In a real app this would be a database collection.
export const users: User[] = [];
