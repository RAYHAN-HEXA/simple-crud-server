const express = require('express');
const app = express();
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const port = process.env.PORT||3000; 

app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://SimpleDbUser:SBdXgtz4GgfC34Vn@cluster0.d0osb03.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    const userDB = client.db('users');
    const userCollection = userDB.collection('users');
    app.get('/users', async(req,res)=>{
      const cursor =  userCollection.find();
      const result = await cursor.toArray();
     res.send(result);

    })

    app.post('/users', async (req, res) => {
      const newUser = req.body;
      console.log('adding new user', newUser);
      const result = await userCollection.insertOne(newUser);
      res.json(result); 
    });
    app.get('/users/:id',async(req,res)=>{
    const id = req.params.id;
    console.log('need user with id ',id)
    const query = {_id : new ObjectId(id)};
    const result = await userCollection.findOne(query);
    res.send(result);
  }
  )
app.patch('/users/:id', async (req, res) => {
const id = req.params.id;
const updatedUser = req.body;
console.log('to update',id, updatedUser);
const query = {_id: new ObjectId(id)};
const update = {
  $set : {
    name : updatedUser.name,
    email : updatedUser.email
  }
}
const options = {}
const result = await userCollection.updateOne(query,update, options);
res.send(result)


}

  )




    app.delete('/users/:id', async(req,res)=>
 {
const id = req.params.id;
const query  = {_id: new ObjectId(id)};
const result = await  userCollection.deleteOne(query);
res.send(result);


 
});

    await client.db("admin").command({ ping: 1 });
    console.log("MongoDB connected!");
  } finally {}
}

run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('simple crud server is running');
});




app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
