import "./style.css";
import { render } from "preact";
import { Ne } from "./ne";
import { editorApp } from "./editor/initial-code";

render(<Ne initialCode={editorApp} />, document.getElementById("app")!);
