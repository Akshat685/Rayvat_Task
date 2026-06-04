import axios from "axios";

const API_URL = "https://dummyjson.com";
const LOCAL_USERS_KEY = "rayvatLocalUsers";

const loadLocalUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveLocalUsers = (users) => {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
};

const generateLocalToken = () => `${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;

const findLocalUser = (username, password) => {
  return loadLocalUsers().find(
    (user) => user.username === username && user.password === password,
  );
};

const addLocalUser = (userData) => {
  const users = loadLocalUsers();
  users.push(userData);
  saveLocalUsers(users);
};

export const authService = {
  login: async (username, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        username,
        password,
        expiresInMins: 30,
      });
      return response.data;
    } catch (error) {
      const localUser = findLocalUser(username, password);
      if (localUser) {
        const { password: _, ...publicUser } = localUser;
        return publicUser;
      }
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Login failed");
      }
      throw error;
    }
  },

  register: async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/user/add`, {
        ...userData,
        expiresInMins: 30,
      });
      const savedUser = {
        ...response.data,
        ...userData,
        token: generateLocalToken(),
      };
      addLocalUser(savedUser);
      const { password: _, ...publicUser } = savedUser;
      return publicUser;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Registration failed");
      }
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};
