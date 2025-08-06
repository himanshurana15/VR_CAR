  import React, { Suspense, useState } from "react";
  import { Canvas } from "@react-three/fiber";
  import { OrbitControls, Center } from "@react-three/drei";
  import "./index.css";
  import Skybox from "./Component/Skybox.jsx";
  import { Untitled } from "./Untitled.jsx";
  import CameraManager from "./Component/CameraManager.jsx";

  export default function App() {
    const carPosition = [0, -2.5, 0];
    const [exteriorColor, setExteriorColor] = useState("#3366ff"); // Default blue
    const [interiorColor, setInteriorColor] = useState("#ffffff");
    const [cameraView, setCameraView] = useState("exterior");
    const [headlightsOn, setHeadlightsOn] = useState(false);
    const [doorsOpen, setDoorsOpen] = useState(false);

    return (
      <>
        <div className="absolute top-5 right-5 w-52 bg-gray-900/80 p-4 rounded-2xl shadow-lg z-10 text-white font-sans">
          <div className="mb-4">
            <p className="text-center font-bold text-sm mb-2">View</p>
            <button
              onClick={() =>
                setCameraView((view) =>
                  view === "exterior" ? "interior" : "exterior"
                )
              }
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Switch to {cameraView === "exterior" ? "Interior" : "Exterior"}
            </button>
          </div>
          <div className="mb-4">
            <p className="text-center font-bold text-sm mb-2">Features</p>
            <button
              onClick={() => setHeadlightsOn(!headlightsOn)}
              className={`w-full font-bold py-2 px-4 rounded-lg transition-colors mb-2 ${
                headlightsOn
                  ? "bg-yellow-400 text-black"
                  : "bg-gray-600 hover:bg-gray-700 text-white"
              }`}
            >
              Headlights {headlightsOn ? "On" : "Off"}
            </button>
            {/* --- Door Toggle Button --- */}
            <button
              onClick={() => setDoorsOpen(!doorsOpen)}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              {doorsOpen ? "Close" : "Open"} Doors
            </button>
          </div>
          <div className="mb-4">
            <p className="text-center font-bold text-sm mb-2">Exterior Color</p>
            <div className="flex justify-around">
              <button
                style={{ backgroundColor: "#ff4d4d" }}
                onClick={() => setExteriorColor("#ff4d4d")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
              <button
                style={{ backgroundColor: "#3366ff" }}
                onClick={() => setExteriorColor("#3366ff")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
              <button
                style={{ backgroundColor: "black" }}
                onClick={() => setExteriorColor("black")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
              <button
                style={{ backgroundColor: "white" }}
                onClick={() => setExteriorColor("white")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
            </div>
          </div>
          <div>
            <p className="text-center font-bold text-sm mb-2">Interior Color</p>
            <div className="flex justify-around">
              <button
                style={{ backgroundColor: "#ffffff" }}
                onClick={() => setInteriorColor("#ffffff")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
              <button
                style={{ backgroundColor: "#D2B48C" }}
                onClick={() => setInteriorColor("#D2B48C")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
              <button
                style={{ backgroundColor: "#000000" }}
                onClick={() => setInteriorColor("#000000")}
                className="w-9 h-9 rounded-full border-2 border-white cursor-pointer transition-transform hover:scale-110"
              ></button>
            </div>
          </div>
        </div>
        <Canvas
          shadows
          camera={{ position: [8, 3, 12], fov: 50 }}
          gl={{ antialias: true }}
        >
          {/* --- Lighting Setup --- */}
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <Suspense fallback={null}>
            <Center position={carPosition}>
              <Untitled
                scale={1.2}
                exteriorColor={exteriorColor}
                interiorColor={interiorColor}
                headlightsOn={headlightsOn}
                doorsOpen={doorsOpen}
              />{" "}
            </Center>
            <Skybox />
          </Suspense>
          <OrbitControls
            enableDamping={true}
            dampingFactor={0.05}
          />
          <CameraManager view={cameraView} carPosition={carPosition} />{" "}
        </Canvas>
      </>
    );
  }
