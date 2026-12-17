
import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const GalleryData = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchArt = async () => {
      try {
        console.log("API URL:", API_URL);

        const response = await fetch(`${API_URL}/api/artwork`);

        console.log("Status:", response.status);
        console.log("Headers:", [...response.headers.entries()]);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const contentType =
          response.headers.get("content-type") || "";

        if (!contentType.includes("application/json")) {
          const text = await response.text();
          console.log("Server response:", text);

          throw new Error("Response is not JSON");
        }

        const result = await response.json();

        setData(
          Array.isArray(result) ? result : result.data || []
        );

      } catch (err) {
        console.error("API not working:", err.message);
      }
    };

    fetchArt();
  }, []);

  return { data };
};

export default GalleryData;
