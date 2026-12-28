import "./style.css";
import { render } from "preact";
import { Ne } from "./ne";
import { sampleTodoApp } from "./editor/initial-code";

render(<Ne initialCode={sampleTodoApp} />, document.getElementById("app")!);
