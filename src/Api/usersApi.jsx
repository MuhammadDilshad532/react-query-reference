import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET users
export const fetchUsers = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// POST user (fake API)
export const addUser = async (user) => {
  const res = await axios.post(API_URL, user);
  return res.data;
};
