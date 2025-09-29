import app from "./app.js";
//in this project we use type module, so we have to provide the extension of file while impporting path.

app.listen(process.env.PORT, ()=>{
    console.log(`server is running on port ${process.env.PORT}`);
    
});