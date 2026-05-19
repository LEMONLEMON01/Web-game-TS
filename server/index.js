import express from "express";
import cors from "cors";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

let Food = [
    {id: 1, name: "Cola can", fulfillment: 5},
    {id: 2, name: "Cola 0.5 bottle", fulfillment: 10}
];

let User = [
  {id: 1, name: "lapica", surname: "rome", login: "admin", password: "1", phone: "88005553535", role: "admin", email: "abc123@gmail.com"}
]

let nextId = 3;

app.post('/data', (req, res) => {
  const { name, fulfillment } = req.body;
  const newItem = {
    id: nextId++,
    name: name,
    fulfillment: Number(fulfillment)
  };
  Food.push(newItem);
  
  res.status(201).json(newItem);
});

app.post('/api/login', (req, res) => {
  const { name, surname, login, password, phone, role, email} = req.body;

  const user = User.find(u => u.password == password && u.login == login)

  if(user){
    res.json({ 
      success: true, 
      token: 'Bearer secret-token-123',
      user: { id: user.id, login: user.login }
    });
  } else{
    res.status(401).json({ 
      success: false, 
      error: 'Неверный логин или пароль' 
    });
  }
}) 

app.post('/api/register', (req, res) => {
  const { name, surname, login, password, phone, role, email} = req.body;
  
  const existingUser = User.find(u => u.login === login);
  if (existingUser) {
    return res.status(400).json({ 
      success: false, 
      error: 'Пользователь с таким логином уже существует' 
    });
  }
  
  const newUser = {
    id: User.length + 1,
    login: login,
    password: password,
    name: name,
    surname: surname,
    phone: phone,
    role: role,
    email: email
  };
  
  User.push(newUser);
  
  res.status(201).json({ 
    success: true, 
    message: 'Пользователь успешно зарегистрирован' 
  });
});

app.get("/api/data", (req, res) => {
  res.json(Food);
});

app.get("/api/userdata", (req, res) => {
  res.json(User);
});

app.get('/data', (req, res) => {
  res.json(Food);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});