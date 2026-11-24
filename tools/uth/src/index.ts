class Component {
  public name: string;
  public attributes: Record<string, string> = {};

  constructor(public filepath: string) {
    // get the component name from the filepath
    this.name = "_" + (filepath.split("/").pop()?.split(".")[0].toLowerCase() ?? "");
  }
}

type Components = Record<string, Component>;

export function uth({ components, targetHtml }: { components: string[]; targetHtml: string }) {
  console.log("Current working directory:", process.cwd());

  const componentsRecord = components.reduce((acc, filepath) => {
    const component = new Component(filepath);
    acc[component.name] = component;
    return acc;
  }, {} as Components);
  renderComponents(componentsRecord, targetHtml);
}

function renderComponents(components: Components, targetHtml: string) {
  const fs = require("fs");
  const targetHtmlContent: string = fs.readFileSync(targetHtml, "utf-8");

  const fragments = targetHtmlContent.split("<_");
  if (fragments.length === 1) {
    return;
  }

  let renderedHtml = fragments[0];

  for (let i = 1; i < fragments.length; i++) {
    const renderedFragment = renderComponent({ fragment: fragments[i], components });
    renderedHtml += renderedFragment;
  }

  renderedHtml += fragments[fragments.length - 1].slice(
    fragments[fragments.length - 1].indexOf(">") + 1,
  );

  fs.writeFileSync(targetHtml.slice(0, -1), renderedHtml, "utf-8");
}

function renderComponent({ fragment, components }: { fragment: string; components: Components }) {
  const componentName = "_" + fragment.split(" ")[0].toLowerCase();
  if (!componentName) {
    console.error("Component name not found in fragment:", fragment);
    process.exit(1);
  }
  const endOfTagIndex = fragment.indexOf(">");
  if (endOfTagIndex === -1) {
    console.error("End of tag not found in fragment:", fragment);
    process.exit(1);
  }

  if (!components[componentName]) {
    console.error("Component not found:", componentName);
    process.exit(1);
  }

  const attributes = parseAttributes(fragment.split(" ").slice(1).join(" "));
  const component = components[componentName];
  component.attributes = attributes;
  console.log(attributes);
  return replaceComponentTag({ component });
}

function parseAttributes(attributesString: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  const regex = /(\w+)="([^"]*)"/g;
  let match;
  console.log(attributesString);
  while ((match = regex.exec(attributesString)) !== null) {
    const [, key, value] = match;
    attributes[key] = value;
  }
  return attributes;
}

function replaceComponentTag({ component }: { component: Component }) {
  const fs = require("fs");
  const componentHtmlContent: string = fs.readFileSync(component.filepath, "utf-8");
  const bodyStartIndex = componentHtmlContent.indexOf("<body>");
  const bodyEndIndex = componentHtmlContent.indexOf("</body>");
  if (bodyStartIndex === -1 || bodyEndIndex === -1) {
    console.error("Body tag not found in component HTML:", component.filepath);
    process.exit(1);
  }
  const bodyContent = componentHtmlContent.slice(bodyStartIndex + 6, bodyEndIndex);
  return replacePlaceholderByAttributes({ html: bodyContent, component });
}

function replacePlaceholderByAttributes({
  html,
  component,
}: {
  html: string;
  component: Component;
}) {
  let updatedHtml = html;
  for (const [key, value] of Object.entries(component.attributes)) {
    updatedHtml = updatedHtml.replace("_" + key, value);
  }
  return updatedHtml;
}
