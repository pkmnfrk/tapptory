import * as fs from "node:fs";
import * as http from "node:http";
import * as path from "node:path";

const PORT = 9080;

const MIME_TYPES = {
  default: "application/octet-stream",
  html: "text/html; charset=UTF-8",
  js: "text/javascript",
  css: "text/css",
  png: "image/png",
  jpg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
};

const ROOT_PATH = process.cwd();
const STATIC_PATH = path.join(ROOT_PATH, "./static");
const SCRIPT_PATH = path.join(ROOT_PATH, "./dist");

const toBool = [() => true, () => false];

const fileExists = async (path) => {
    try {
        await fs.promises.access(path, fs.constants.F_OK);
        // console.log("Path", path, "exists");
        return true;
    } catch(e) {
        // console.log("Path", path, "doesn't exist", e);
        return false;
    }
}

const locateFile = async (url) => {
    if (url.startsWith("/")) {
        url = "." + url;
    }
    if (url.endsWith("/")) url += "index.html";
    
    let realPath = "";

    if (url === "./favicon.ico") {
        realPath = path.join(STATIC_PATH, "icon.png");
    }

    if (!realPath) {
        realPath = path.join(STATIC_PATH, url);
        if (!await fileExists(realPath)) {
            realPath = "";
        }
    }
    if (!realPath) {
        realPath = path.join(SCRIPT_PATH, url);
        if (!await fileExists(realPath)) {
            realPath = "";
        }
    }

    if (!realPath) {
        return [path.join(STATIC_PATH, "404.html"), false];
    }
    return [realPath, true];
}

const prepareFile = async (url) => {
  const [filePath, found] = await locateFile(url);
  const streamPath = found ? filePath : `${STATIC_PATH}/404.html`;
  const ext = path.extname(streamPath).substring(1).toLowerCase();
  const stream = fs.createReadStream(streamPath);
  return { found, ext, stream };
};

http
  .createServer(async (req, res) => {
    const file = await prepareFile(req.url);
    const statusCode = file.found ? 200 : 404;
    const mimeType = MIME_TYPES[file.ext] || MIME_TYPES.default;
    res.writeHead(statusCode, { "Content-Type": mimeType });
    file.stream.pipe(res);
    console.log(`${req.method} ${req.url} ${statusCode}`);
  })
  .listen(PORT);

console.log(`Server running at http://127.0.0.1:${PORT}/`);
