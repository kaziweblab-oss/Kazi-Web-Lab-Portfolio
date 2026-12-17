import { app } from "./app.js";
import { connectDB } from "./config/db.js";

const DBURL = process.env.DBURL;

if (!DBURL) {
  throw new Error("DBURL env variable is Required.");
}

app.listen(async () => {
  await connectDB(DBURL);
  console.log(`Your server is Successfully Running.`);
});
