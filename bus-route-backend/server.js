import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

const MAPPLS_CLIENT_ID = "96dHZVzsAuupL976G-5K8cmovBSlcXHaDN5Sp2WWd9QSdeI1yZSXr6uUUhGOMalIj01LSUr28eYGU-l4bo42bQ==";
const MAPPLS_CLIENT_SECRET = "lrFxI-iSEg8qMnrPCHHQAzTCBT87peFmRNCN0ev2eb1N0OJSOxsuBAAgUr6193J2qx35YrFUT8L6TvYv99h0z2JOp9q5d8FP";

app.get("/api/token", async (req, res) => {
  try {
    const response = await axios.post(
      "https://outpost.mappls.com/api/security/oauth/token",
      null,
      {
        params: {
          grant_type: "client_credentials",
          client_id: MAPPLS_CLIENT_ID,
          client_secret: MAPPLS_CLIENT_SECRET,
        },
      }
    );

    res.json({ token: response.data.access_token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Mappls backend running on port 5000");
});
