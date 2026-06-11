import express from "express";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

const messages = [
  {
    message: "Hello, I am Jannah",
    user: "Jannah",
  },
];

app.get("/messages", (req, res) => {
  res.json(messages);
});

function checkInput(req, res, next) {
  const { message, user } = req.body;

  if (!message || !user) {
    res.status(400).send("Message or user is missing");
    return res;
  }

  messages.push({
    message,
    user,
  });

  next();
}

app.post("/newmessage", checkInput, (req, res) => {
  // const { message, user } = req.body;
  res.send("ok");
});

app.listen(port, () => {
  console.error(`server listening on port ${port}`);
});
