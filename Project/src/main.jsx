import {createRoot} from "react-dom/client";
import Card from "./Card";
const root=createRoot(document.getElementById("root"))
function App()
{
  return(<Card/>)
}
root.render(<App/>)



  