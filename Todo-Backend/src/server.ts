import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Noteroute from "./routes/notes.route.js"

dotenv.config();

const PORT = process.env.PORT || 5000;

await connectDB();

app.use("/api/notes",Noteroute);


app.get('/',(req,res)=>{
  console.log("Server is Visited");
  res.json({
    "hello":"User"
  });
});
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
