// const express = require("express");
// const app = express();
// // const users = require("./users.js");
// const User = require("../models/users.js");
// const post = require("../models/posts.js");


// app.get("/getcookies", (req, res) => {
//     res.cookie("greet","hello");
//     res.send("sent you some cookies");
// })

// app.get("/", (req, res) => {
//     res.send("Hi, I am root!");
    
// })

// app.use("/Users",User);
// app.use("/post",post);

// app.listen(3000, () => {
//     console.log("server is listening to 3000");
// });

// const express = require("express");
// const app = express();

// const userRoutes = require("../routes/users.js");
// const postRoutes = require("../routes/posts.js");

// app.get("/getcookies", (req, res) => {
//     res.cookie("greet", "hello");
//     res.send("sent you some cookies");
// });

// app.get("/", (req, res) => {
//     res.send("Hi, I am root!");
// });

// app.use("/users", userRoutes);
// app.use("/posts", postRoutes);

// app.listen(3000, () => {
//     console.log("server is listening to 3000");
// });


const express = require("express");
const app = express();

const User = require("../models/users.js");
const Post = require("../models/posts.js");

app.get("/getcookies", (req, res) => {
    res.cookie("greet", "hello");
    res.send("sent you some cookies");
});

app.get("/", (req, res) => {
    res.send("Hi, I am root!");
});

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});
