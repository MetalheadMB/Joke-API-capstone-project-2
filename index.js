import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/",(req,res) =>{
  res.render("index.ejs" , {content : "joke of the year"});
});

app.get("/joke" , async(req,res)=>{
  let category = req.query.category || "Any";
  if(Array.isArray(category))
  {
    category = category.join(",");
  }

  const params = new URLSearchParams();

  if (req.query.type) params.append("type", req.query.type);
  if (req.query.lang) params.append("lang", req.query.lang);
  if (req.query.amount) params.append("amount", req.query.amount);
  if (req.query.blacklistFlags) {
     const flags = Array.isArray(req.query.blacklistFlags) ? req.query.blacklistFlags.join(",") : req.query.blacklistFlags;
     params.append("blacklistFlags",req.query.blacklistFlags);
  }

  const url = `https://v2.jokeapi.dev/joke/${category}?${params.toString()}`;

  try {
    const result = await axios.get(url);

    let content = "";

    if (result.data.type === "single") {
      content = result.data.joke;
    } else {
      content = result.data.setup + "\n" + result.data.delivery;
    }

    res.render("index.ejs", { content });

  } catch (error) {
    res.render("index.ejs", {
      content: error.response?.data?.message || "Failed to fetch joke 😢"
    });
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});