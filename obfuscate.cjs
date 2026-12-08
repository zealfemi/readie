const fs = require("fs");
const path = require("path");
const JavaScriptObfuscator = require("javascript-obfuscator");

const distPath = path.resolve(__dirname, "dist");

function processDirectory(directory) {
  fs.readdirSync(directory).forEach((file) => {
    const filePath = path.join(directory, file);

    if (fs.statSync(filePath).isDirectory()) {
      processDirectory(filePath);
      return;
    }

    if (!file.endsWith(".js")) return;

    const source = fs.readFileSync(filePath, "utf8");

    const result = JavaScriptObfuscator.obfuscate(source, {
      compact: true,
      identifierNamesGenerator: "hexadecimal",
      stringArray: true,
      stringArrayThreshold: 0.75,
      controlFlowFlattening: false,
      deadCodeInjection: false,
      renameGlobals: false,
    });

    fs.writeFileSync(filePath, result.getObfuscatedCode());

    console.log(`Obfuscated: ${filePath}`);
  });
}

if (!fs.existsSync(distPath)) {
  console.error("Build folder not found. Run npm run build first.");
  process.exit(1);
}

processDirectory(distPath);

console.log("All JavaScript files have been obfuscated.");
