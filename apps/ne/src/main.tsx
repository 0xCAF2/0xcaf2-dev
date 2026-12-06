import "./style.css"
import { render } from "preact";
import { Ne } from "./editor/ne";

render(<Ne />, document.getElementById("app")!);
