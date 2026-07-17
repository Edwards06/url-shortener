const express = require("express");
const app = express();
app.use(express.json());




const links = {};
function genereazaCod() {
  const caractere = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let cod = "";
  for (let i = 0; i < 6; i++) {
    const indexRandom = Math.floor(Math.random() * caractere.length);
    cod = cod + caractere[indexRandom];
  }
  return cod;
}

app.post("/shorten", (req, res) => {
  const url = req.body.url;
  const cod = genereazaCod();
  links[cod] = url;
  res.json({ cod: cod, link_scurt: "http://localhost:3000/" + cod });
});

app.get("/:cod", (req, res) => {
  const cod = req.params.cod;
  const urlLung = links[cod];

  if (!urlLung) {
    res.status(404).json({ eroare: "codul nu există" });
    return;
  }

  res.redirect(urlLung);
});

app.listen(3000, () => {
  console.log("Serverul rulează pe portul 3000");
});
