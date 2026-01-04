const express = require('express');
const cors = require('cors');
const fs = require('fs');
const port = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
   return res.json({ exist: false });
   
  };
  
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
   
  const userExist = users.some(user => user.username === username && user.password === password);
   
  if (userExist) {
   res.json({ exist: true })
   console.log("User logged in", username);
  } else {
   res.json({ exist: false })
   console.log("Username or password wrong", username);
  };

});
  
app.post('/signup', (req, res) => {
  const { username, password } = req.body;
  
   
  let users = []
  if (fs.existsSync('users.json')) {
   users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
  };
  
  const UserExist = (users.some(u => u.username === username));
  if (UserExist) {
   return res.json({ message: "User already existed" });
   }
  
  users.push({ username, password });
  
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
  
  res.json({ message: "signup success" });

});

app.listen(port, () => {
  console.log(`server running at http:/localhost:${port}`);
});