import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import GuidePage from "./GuidePage";
import "./styles.css";

const slug = document.body.dataset.guide;
const root = document.getElementById("root");
if (root.hasChildNodes()) hydrateRoot(root, <GuidePage slug={slug} />);
else createRoot(root).render(<GuidePage slug={slug} />);
