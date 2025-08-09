import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: [
    {
      id: 1,
      title: "E-commerce App",
      description: "Full MERN stack e-commerce platform with cart, checkout, and payment integration.",
      tech: ["React", "Redux", "Node.js", "MongoDB"],
      category: "MERN",
      image: "/images/ecommerce.jpg",
      link: "https://github.com/username/ecommerce"
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Responsive personal portfolio built with React and Tailwind CSS.",
      tech: ["React", "TailwindCSS"],
      category: "React",
      image: "/images/portfolio.jpg",
      link: "https://github.com/username/portfolio"
    },
    {
      id: 3,
      title: "Chat Application",
      description: "Real-time chat app using Socket.io and Node.js backend.",
      tech: ["Node.js", "Socket.io"],
      category: "Node.js",
      image: "/images/chatapp.jpg",
      link: "https://github.com/username/chat-app"
    }
  ],
  filter: "All"
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { setFilter } = projectSlice.actions;
export default projectSlice.reducer;
