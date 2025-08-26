const myhttp = require("http");
//Create server
const myserver = myhttp.createServer((req,res) => {

    res.end("Hello form Server is Running : : RAM");

    //create portno and server running
});
    myserver.listen(8080,"127.0.0.1", () => {
        console.log("Hello from Server is running on port 8080 cccc: RAM");
        
    })
