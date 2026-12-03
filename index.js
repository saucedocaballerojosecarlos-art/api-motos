const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.get("/motos", async (req, res) => {
  const { data, error } = await supabase.from("motos").select("*").order("id");
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/motos", async (req, res) => {
  const { data, error } = await supabase.from("motos").insert(req.body).select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

app.listen(process.env.PORT || 3000);
