const express = require('express') // Import from node_modules

const app = express() // Functie express(), dit toevoegen aan var app & later settings aan toevoegen.

app.get('/', (req, res) => { // '/' => Op local host, poort 3000. req = Request. Res = Response.
  res.send('Hello James... How are you ;). Pretty good thanks.')
})

console.log("API is up and running, YIPEEE");

app.listen(3000)