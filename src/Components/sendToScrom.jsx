const sendToScrom = (html) => {
  const docString = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
</head>
<body>
  ${html}
</body>
</html>`;

  // Convert string to real Document
  const parser = new DOMParser();
  const doc = parser.parseFromString(docString, "text/html");

  return doc;
};

export default sendToScrom;
