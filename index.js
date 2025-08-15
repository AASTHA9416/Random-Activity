import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://bored-api.appbrewery.com/random");
    const result = response.data;
    console.log(result);
    res.render("index.ejs", { data: result});
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      error: error.message,
    });
  }
});

app.post("/", async (req, res) => {
  try{
     console.log("request body"+req.body.type +" , "+ req.body.participants);
  const type1=req.body.type;
  const participants1=req.body.participants;
  const response=await axios.get(`https://bored-api.appbrewery.com/filter?type=${type1}&participants=${participants1}`);
  const result=response.data;
  console.log(result);
  const activity=result[ Math.floor( Math.random()*result.length)];
  res.render("index.ejs",{data:activity});
  }
  catch(error){
   console.error("Failed to make request:", error.message);
    res.render("index.ejs",{
      error:"NO ACTIVITY IS THERE WITH SPECIFIC FILTERS",
    })
  }
 


  
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
