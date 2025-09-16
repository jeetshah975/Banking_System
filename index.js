const express=require('express');
const app=express();
const path=require('path')
const fs = require('fs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'./Front_file')))
const USERS_FILE=path.join(__dirname,'user.json');
function getUsers(){
    if(!isFinite.existsSync(USERS_FILE)){
        
    }
}
function saveUsers(users){
    fs.writeFileSync(USERS_FILE,JSON.stringify(users,null,2))
}
app.post('/signup', (req, res) => {
  const { name,email, password } = req.body;
 let users=getUsers();
 if(users.some(user=>user.email===email)){
    return res.status (400).json({success:false,message:'User already exists'});

 }
const newUser={id:'u_'+Date.now(),name,email,password};
users.push(newUser);
saveUsers(users);
  // TODO: save to database
 
});
app.post('/login',(req,res)=>{
    const {email,password}=req.body;
    const users=users.find(u=>u.email ===email&&u.password===password);
    if(!user){
        return res.status(401).json({success:false,message:'Invalid credentials'});

    }
    res.json({success:true,message:'Login successful',user})
})


app.get('/about',(req,res)=>{
    console.log('about page')
    res.send('This is the about page')

})
app.listen(5000,()=>{
    console.log('Site is listening on 5000....')
})