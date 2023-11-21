//in server/server.js
const express = require('express');
const bodyParser = require('body-parser')
const cors = require('cors')
const app = express();
const port = 3005;

// We are using our packages here
app.use( bodyParser.json() );       // to support JSON-encoded bodies

app.use(bodyParser.urlencoded({     // to support URL-encoded bodies
 extended: true})); 
app.use(cors())

// Serve static files from the 'public' directory
app.use(express.static('public'));

//You can use this to check if your server is working
app.get('/', (req, res)=>{
res.sendFile(__dirname + '/public/index.html');
})



//Start your server on a specified port
app.listen(port, ()=>{
    console.log(`Server is runing on port ${port}`)
})
