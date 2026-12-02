import http from "http";
import express from "express";
import dotenv from "dotenv";
import { Socket, Server as SocketServer } from "socket.io";
import fs from "fs/promises";
import path from "path";
import { exec, spawn } from "child_process";
import cors from "cors";
import chokidar from "chokidar";

// "dev": "ts-node index.ts"

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
const server = http.createServer(app);
const io = new SocketServer({
  cors: { credentials: true, origin: "*" },
});

chokidar.watch("./vite").on("all", (event, path) => {
  io.emit("file:refreash", path);
});
let currentDirectory = process.cwd(); //

io.on("connection", (socket: Socket) => {
  socket.on("terminal:write", async (command) => {
    console.log(command);

    if (command.startsWith("cd ")) {
      const targetDir = command.slice(3).trim();

      if (!targetDir) {
        io.emit("terminal:output", "Error: No directory specified");
        return;
      }

      const newDirectory = path.resolve(currentDirectory, targetDir);

      try {
        await fs.access(newDirectory);
        currentDirectory = newDirectory;
        io.emit("terminal:output", `Changed directory to ${currentDirectory}`);
      } catch (err) {
        io.emit(
          "terminal:output",
          `Error: Directory ${newDirectory} does not exist`
        );
      }
    } else if (command.startsWith("npm install")) {
      const installProcess = spawn("npm", ["install"], {
        cwd: currentDirectory,
      });

      installProcess.stdout.on("data", (data) => {
        io.emit("terminal:output", data.toString());
      });

      installProcess.stderr.on("data", (data) => {
        io.emit("terminal:output", data.toString());
      });

      installProcess.on("close", (code) => {
        if (code === 0) {
          io.emit(
            "terminal:output",
            "Package installation completed successfully."
          );
        } else {
          io.emit(
            "terminal:output",
            `Package installation failed with code ${code}.`
          );
        }
      });
    } else {
      exec(command, { cwd: currentDirectory }, (error, stdout, stderr) => {
        if (error) {
          io.emit("terminal:output", error.message);
          return;
        }
        if (stderr) {
          io.emit("terminal:output", stderr);
          return;
        }
        io.emit("terminal:output", stdout);
      });
    }
  });

  socket.on("file:change", async ({ path, content }) => {
    await fs.writeFile(`./vite${path}`, content);
  });

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

io.attach(server);

app.get("/files", async (req, res) => {
  const fileTree = await generateFileTree("./vite");
  return res.json({ tree: fileTree });
});

app.get("/files/content", async (req, res) => {
  const path = req.query.path;
  const content = await fs.readFile(`./vite${path}`, "utf-8");
  return res.json({ content });
});

// async function generateFileTree(directory: string) {
//   const tree = {};

//   async function buildTree(currentDir: any, currentTree: any) {
//     const files = await fs.readdir(currentDir);

//     for (const file of files) {
//       if (file === "node_modules" || file === "package-lock.json") {
//         continue;
//       }

//       const filePath = path.join(currentDir, file);
//       const stat = await fs.stat(filePath);

//       if (stat.isDirectory()) {
//         currentTree[file] = {};
//         await buildTree(filePath, currentTree[file]);
//       } else {
//         currentTree[file] = null;
//       }
//     }
//   }

//   await buildTree(directory, tree);
//   return tree;
// }

async function generateFileTree(directory: string) {
  const tree: { [key: string]: any } = {};

  async function buildTree(
    currentDir: string,
    currentTree: { [key: string]: any }
  ) {
    const files = await fs.readdir(currentDir);

    // Separate directories and files
    const directories: string[] = [];
    const regularFiles: string[] = [];

    for (const file of files) {
      // Skip node_modules and package-lock.json
      if (file === "node_modules" || file === "package-lock.json") {
        continue;
      }

      const filePath = path.join(currentDir, file);
      const stat = await fs.stat(filePath);

      if (stat.isDirectory()) {
        directories.push(file);
      } else {
        regularFiles.push(file);
      }
    }

    // Process directories first
    for (const dir of directories) {
      currentTree[dir] = {};
      await buildTree(path.join(currentDir, dir), currentTree[dir]);
    }

    // Process files second
    for (const file of regularFiles) {
      currentTree[file] = null;
    }
  }

  await buildTree(directory, tree);
  return tree;
}

const PORT = process.env.PORT || 4100;
server.listen(PORT, () => console.log(`Docker server started at PORT:${PORT}`));
