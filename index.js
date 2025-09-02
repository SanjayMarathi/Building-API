import express from "express";

const app = express();
const port = 3000;

// Middleware to parse JSON body
app.use(express.json());

// Sample jokes data
let jokes = [
  { id: 1, jokeText: "Why don't programmers like nature?", jokeType: "Programming" },
  { id: 2, jokeText: "Why do Java developers wear glasses?", jokeType: "Java" },
  { id: 3, jokeText: "What's a programmer's favorite hangout place?", jokeType: "Programming" }
];

// 1. GET all jokes
app.get("/jokes", (req, res) => {
  res.json(jokes);
});

// 2. GET a single joke by ID
app.get("/jokes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const joke = jokes.find(j => j.id === id);
  if (joke) {
    res.json(joke);
  } else {
    res.status(404).json({ error: "Joke not found" });
  }
});

// 3. POST a new joke
app.post("/jokes", (req, res) => {
  const newJoke = {
    id: jokes.length + 1,
    jokeText: req.body.jokeText,
    jokeType: req.body.jokeType
  };
  jokes.push(newJoke);
  res.status(201).json(newJoke);
});

// 4. PUT (update) a joke by ID
app.put("/jokes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const jokeIdx = jokes.findIndex(j => j.id === id);
  if (jokeIdx !== -1) {
    jokes[jokeIdx].jokeText = req.body.jokeText;
    jokes[jokeIdx].jokeType = req.body.jokeType;
    res.json(jokes[jokeIdx]);
  } else {
    res.status(404).json({ error: "Joke not found" });
  }
});

// 5. DELETE a joke by ID
app.delete("/jokes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const jokeIdx = jokes.findIndex(j => j.id === id);
  if (jokeIdx !== -1) {
    const deletedJoke = jokes.splice(jokeIdx, 1);
    res.json(deletedJoke[0]);
  } else {
    res.status(404).json({ error: "Joke not found" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
