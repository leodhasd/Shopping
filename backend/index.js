


const express=require("express")
const cors=require("cors")

const mongoose=require("mongoose")
const bcrypt=require("bcryptjs")

require("dotenv").config()

const app=express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT;

const dns = require("dns")

dns.setServers (['8.8.8.8','1.1.1.1'])

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongo connect"))
.catch((res)=>console.log(res))


const ProductSchema1 = new mongoose.Schema({
  productname: String,
  category: String,
  price: String,
  pricediscounted: String,
  offerpercentage: String,
  Ratings: Number,
  Ratingusers: Number,
  image: String,
  description: String,
  stock: String
});

const Prod = mongoose.model('Prod', ProductSchema1);

app.post("/add", async (req, res) => {
  try {
    const prod = await Prod.create(req.body);
    res.status(201).json(prod);
  }
  catch(err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/add',async(req,res)=>{
  try {
    const prod= await Prod.find()
    res.send(prod)
  }
  catch(err) {
    res.status(500).json({ error: err.message });
  }
})


const UserSchema = new mongoose.Schema({
  username: String,
  email: {
    type: String,
    unique: true
  },
  password: String
});

const User = mongoose.model("User", UserSchema);



app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if(existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    res.json({
      success: true,
      message: "Account created successfully"
    });

  }
  catch(err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if(!user) {
      return res.status(404).json({
        message: "Account not found. Please register."
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if(!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      username: user.username
    });

  }
  catch(err) {
    res.status(500).json({ error: err.message });
  }
});


app.listen(PORT,()=>{
    console.log("App is working on localhost:" +PORT)
});
