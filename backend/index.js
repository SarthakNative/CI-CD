const express = require('express');
const userRoutes=require('./routes/User');
const app =express();
app.use('/user-details',userRoutes);

app.use('/',(re,res)=>{
res.json({
    default: "The app is working"
})
});

const PORT = 8080;
app.listen(PORT,()=>{
console.log('app listenening on port:', PORT);
})