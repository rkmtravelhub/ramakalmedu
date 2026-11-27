import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Itinerary from "./Itinerary";
import "./styles.css";

const root = document.getElementById("root");
if (root.hasChildNodes()) hydrateRoot(root, <Itinerary />);
else createRoot(root).render(<Itinerary />);
