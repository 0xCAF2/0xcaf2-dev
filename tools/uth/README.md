# uth

A useless templated HTML generator.

## Features

- Render primitive HTML components from templates.
  - Substitute placeholders with simple strings.
- Support for custom attributes in components.

## Usage

### Create a Component file

A component is pure HTML with placeholders for dynamic content.
For example, you might have a file `item.html` with the following content:

```html
<!doctype html>
<body>
  <div style="color: _color;">_content</div>
</body>
</html>
```

The children of the body tag will be used as your component's content.

### Write a Template

Create an HTML template file with placeholders for your components. For example:

<!-- oxfmt-ignore -->
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Page</title>
  </head>
  <body>
    <_item color="blue" content="Hello World." />
    <_item color="green" content="See you later, World." />
  </body>
</html>
```

### Generate HTML

Edit `tests/index.test.ts` to specify your template and component files. Then, run:

```bash
vp test
```

The result file will be created as `*.htm`.
