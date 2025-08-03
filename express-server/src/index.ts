import express from "express";
import { createClient } from "redis";

const client = createClient();
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/submit", async (req, res) => {
    try {
      console.log(req.body)
    const { problemId, userId, code, language } = req.body;
  const data =  await client.lPush(
      "submissions",
      JSON.stringify({ problemId, userId, code, language })
  );
        console.log(data)
    res.status(200).json({
      message: "data insert successfully",
      sucess: true,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: `error in submit: ${error}`,
    });
  }
});

async function main() {
  try {
    await client.connect();
    console.log("Connected to Redis");
  } catch (error) {
    console.error("Could not connect to Redis", error);
    return;
  }

  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}
main();
