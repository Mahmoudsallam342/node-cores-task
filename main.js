const { log } = require("node:console");
const path = require("node:path");
const fs = require("node:fs");
const filePath = path.resolve("./file.txt");
// console.log(filePath);

const EventEmitter = require("node:events");
const event = new EventEmitter();
// =====================q1===========================
// function pathreturn() {
//   console.log({ __dirname });
//   console.log({ __filename });
// }
// pathreturn();
// =======================================================================================

// =====================q2===========================
// function getFileName(filePath) {
//   return path.basename(filePath);
// }
// console.log(getFileName(__filename));
// =======================================================================================

// =====================q3===========================

// const obj = {
//   dir: "/folder",
//   name: "app",
//   ext: ".js",
// };
// function buildPath(obj) {
//   return path.format(obj);
// }
// console.log(buildPath(obj));
// =======================================================================================

// =====================q4===========================

// function fileExtention(filePath) {
//   return path.extname(filePath);
// }
// console.log(fileExtention(__filename));
// =======================================================================================

// =====================q5===========================

// function getParse(filePath) {
//   const parsedData = path.parse(filePath);
//   return {
//     name: parsedData.name,
//     ext: parsedData.ext,
//   };
// }
// console.log(getParse(__filename));
// =======================================================================================

// =====================q6===========================

// function checkAbsolute(filePath) {
//   return path.isAbsolute(filePath);
// }
// console.log(checkAbsolute(__filename));
// =======================================================================================

// =====================q7===========================

// function joinSegments(...data) {
//   return path.join(...data);
// }
// console.log(joinSegments("src", "components", "App.js"));
// =======================================================================================

// =====================q8===========================

// function resolvePaths(relative) {
//   return path.resolve(relative);
// }
// console.log(resolvePaths("./index.js"));
// =======================================================================================

// =====================q9===========================

// function joinPaths(path1, path2) {
//   return path.join(path1, path2);
// }
// console.log(joinPaths("/folder1", " folder2/file.txt"));
// =======================================================================================

// =====================q10===========================
// function deleteFile(filePath) {
//   fs.unlink(filePath, (error) => {
//     if (error) {
//       console.log(error);
//       return;
//     }
//     console.log("file deleted");
//   });
// }
// deleteFile("./dddd.txt");
// =======================================================================================

// =====================q11===========================
// function createFolder(folderPath) {
//   try {
//     fs.mkdirSync(folderPath);
//     console.log("folder created");
//   } catch (error) {
//     console.log(error);
//   }
// }
// createFolder("./createdfolder");
// =======================================================================================

// =====================q12===========================
// event.on("start", () => {
//   console.log("Welcome event triggered!");
// });
// event.emit("start");
// =======================================================================================

// =====================q13===========================

// event.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });
// event.emit("login", "ahmed");
// =======================================================================================

// =====================q14===========================
// try {
//   const data = fs.readFileSync(filePath, { encoding: "utf-8", flag: "r" });
//   console.log(data);
// } catch (error) {
//   console.log(error);
// }
// =======================================================================================

// =====================q15===========================
// const additionFile = path.resolve("./addition.txt");
// fs.writeFile(
//   additionFile,
//   "changes saved",
//   { encoding: "utf-8", flag: "w" },
//   (error) => {
//     if (error) {
//       console.log(error);
//     }
//   }
// );
// =======================================================================================

// =====================q16===========================
// const checkFilePath = path.resolve("./file.txt");
// const checkFile = fs.existsSync(checkFilePath);
// console.log(checkFile);
// =======================================================================================
// =====================q17===========================
const os = require("node:os");
// function osData() {
//   return {
//     platform: os.platform(),
//     arch: os.arch(),
//   };
// }
// console.log(osData());

// =======================================================================================
