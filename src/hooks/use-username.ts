import { nanoid } from "nanoid";
import { useEffect, useState } from "react";
const ANIMALS = ["wolf", "tiger", "eagle", "lion", "panther"];
const STORAGE_KEY = "chat_username";
const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `anonymous-${word}-${nanoid(5)}`;
};

export const useUsername=()=>{
    const [username, setUsername] = useState("");
     useEffect(() => {
        const main = () => {
          const store = localStorage.getItem(STORAGE_KEY);
          if (store) {
            setUsername(store);
            return;
          }
          const generated = generateUsername();
          localStorage.setItem(STORAGE_KEY, generated);
          setUsername(generated);
        };
        main();
      }, []);
return {username};
    
}