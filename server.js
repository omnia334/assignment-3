const http = require("node:http");
const fs = require("fs");
let port = 3000;

const filePath = "./users.json";

function readUsers() {
    const data = fs.readFileSync(filePath, { encoding: "utf-8" });
    return JSON.parse(data); 
}
function writeUsers(usersArr) {
    const data = JSON.stringify(usersArr);
    fs.writeFile(filePath, data, () => console.log("Users Saved!"));
}


const server = http.createServer((req, res) => {
    const { url, method } = req;

    if (method === "POST" && url === "/user") {
        let body = "";
        req.on("data", chunk => body += chunk.toString());
        req.on("end", () => {
            try {
                const newUser = JSON.parse(body);
                const users = readUsers();
                if (users.some(u => u.email === newUser.email)) {
                    res.writeHead(400, { "content-type": "application/json" });
                    return res.end(JSON.stringify({ message: "Email already exists" }));
                }
                if (users.some(u => u.id === newUser.id)) {
                    res.writeHead(400, { "content-type": "application/json" });
                    return res.end(JSON.stringify({ message: "ID already exists" }));
                }
                users.push(newUser);
                writeUsers(users);
                res.writeHead(201, { "content-type": "application/json" });
                res.end(JSON.stringify({ message: "User added successfully", user: newUser }));
            } catch (err) {
                res.writeHead(400, { "content-type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });
    }
    else if (method === "GET" && url === "/user") {
        const users = readUsers();
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ users }));
    }
    else if (method === "GET" && url.startsWith("/user/")) {
        const id = url.replace("/user/", "");
        const users = readUsers();
        const user = users.find(u => u.id === id);
        if (!user) {
            res.writeHead(404, { "content-type": "application/json" });
            return res.end(JSON.stringify({ message: "User not found" }));
        }
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ user }));
    }
    else if (method === "PATCH" && url.startsWith("/user/")) {
        const id = url.replace("/user/", "");
        let body = "";
        req.on("data", chunk => body += chunk.toString());
        req.on("end", () => {
            const updated = JSON.parse(body);
            const users = readUsers();
            const user = users.find(u => u.id === id);
            if (!user) {
                res.writeHead(404, { "content-type": "application/json" });
                return res.end(JSON.stringify({ message: "User not found" }));
            }
            if (updated.name) user.name = updated.name;
            if (updated.email) user.email = updated.email;
            if (updated.age) user.age = updated.age;
            writeUsers(users);
            res.writeHead(200, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: "User updated", user }));
        });
    }
    else if (method === "DELETE" && url.startsWith("/user/")) {
        const id = url.replace("/user/", "");
        const users = readUsers();
        const filtered = users.filter(u => u.id !== id);
        if (filtered.length === users.length) {
            res.writeHead(404, { "content-type": "application/json" });
            return res.end(JSON.stringify({ message: "User not found" }));
        }
        writeUsers(filtered);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "User deleted" }));
    }
    else {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("404 page not found");
    }
});

server.listen(port, () =>
    console.log(`Server running on port ${port}`)
);

