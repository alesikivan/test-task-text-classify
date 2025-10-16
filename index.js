import express from "express";
import cors from "cors";

import { classifyText } from "./utils/classify.js";
import { validateClassifyRequest } from "./utils/validations.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/classify", validateClassifyRequest, async (req, res) => {
  try {
    const { text } = req.body;

    const responseText = await classifyText(text);

    try {
      return res.json(JSON.parse(responseText))
    } catch (err) {
      console.error("Can not convert to JSON:", err);
      return res.json({ zip: null, brand: null, category: null, time_pref: null });
    }

  } catch (err) {
    console.error("Classify error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Server init
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
