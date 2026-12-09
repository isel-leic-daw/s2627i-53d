import { createRoot } from "react-dom/client";
import {App} from "./App.tsx"

//console.log("main starting");
//main()

const container = document.getElementById("container")!;
const root = createRoot(container);
root.render(<App />);