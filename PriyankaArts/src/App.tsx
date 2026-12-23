import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import AllArtworks from "./Artwork";
import Contact from "./components/Contact";
const API_URL = import.meta.env.VITE_API_URL
import ArtworkDetails from "./components/ArtWorkDetails";

function App() {
  interface ContactFormData {
  name: string;
  email: string;
  enquiry: string;
  message: string;
}
  const handleContactSubmit = async (formData: ContactFormData) => {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to send enquiry");
  }

  return data;
};
  return (
    <Routes>
       
      <Route path="/" element={<Home />} />
      <Route path="/artworks" element={<AllArtworks />} />
      <Route path="/contact" element={<Contact onSubmit={handleContactSubmit}/>}></Route>
      <Route path="/artwork/:id" element={<ArtworkDetails />} />
    </Routes>
  );
}

export default App;