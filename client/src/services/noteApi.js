import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getNotes() {
  const res = await axios.get(`${API_URL}/api/notes`);
  return res.data;
}

export async function insertNote(newNote){
    const res = await axios.post(`${API_URL}/api/notes`, newNote);
    return res.data;
}

export async function removeNote(id) {
    await axios.delete(`${API_URL}/api/notes/${id}`);    
}