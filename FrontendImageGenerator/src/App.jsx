import "./App.css";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { ArrowUpIcon } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import { useState } from "react";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState([]);

  async function handleClick(e) {
    e.preventDefault();

    try {
      const response = await axios.get(`http://localhost:8080/ask-ai?prompt=${prompt}`);
      const newImage = response.data;

      setImages(prev => {
        if (prev.length < 3) {
          return [...prev, newImage];
        } else {
          return [newImage];
        }
      });
    } catch (error) {
      console.error("Error fetching image:", error);
    }
  }

  return (
    <div className="bg-black w-full h-screen text-white">
      <div className="w-full flex flex-col justify-center items-center pt-8 gap-24">
        <div className="h-14">
          <h1 className="text-4xl md:text-5xl bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-400 bg-clip-text text-transparent font-bold text-center shadow-lg h-14">
            Image Generator
          </h1>
          <p className="text-muted-foreground md:text-lg text-white/70 text-center mt-2">
            Generate stunning AI-powered images from your text prompts in seconds.
          </p>
        </div>


        <div>
          <h1 className="md:text-2xl text-xl text-white font-semibold">
            <Typewriter
              words={["How can I bring your imagination to life?"]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              delaySpeed={1000}
              deleteSpeed={60}
            />
          </h1>
        </div>

        <div className="w-full flex justify-center">
          <div className="relative w-2/3">
            <Input
              type="text"
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt..."
              className="text-lg py-10 pr-14 border border-white/20 shadow-blue-700 backdrop-blur-sm focus:border-blue-400 transition-all delay-150 active:border-blue-400 rounded-xl"
            />
            <Button
              type="submit"
              size="icon"
              onClick={handleClick}
              className="absolute top-1/2 right-4 rounded-full -translate-y-1/2 h-10 w-10 bg-blue-500 font-bold hover:bg-blue-700"
            >
              <ArrowUpIcon className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>


      <div className="w-full h-2/3 grid grid-cols-3 grid-rows-1 gap-4 p-4">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Generated ${index}`}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        ))}
      </div>
    </div>
  );
}

export default App;