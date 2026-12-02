const express=require('express'),mongoose=require('mongoose'),cors=require('cors');
const app=express();app.use(cors());app.use(express.json());app.use(express.static('public'));
mongoose.connect('mongodb://127.0.0.1:27017/inventory').then(()=>console.log('MongoDB connected')).catch(e=>console.log('Mongo error',e.message));
const h=f=>(req,res)=>f(req,res).catch(e=>res.status(500).json({error:e.message}));

const P=mongoose.model('Product',new mongoose.Schema({name:String,quantity:Number,price:Number,supplier:String}));
app.get('/api/products',h(async(req,res)=>res.json(await P.find())));
app.post('/api/products',h(async(req,res)=>res.json(await P.create(req.body))));
app.put('/api/products/:id',h(async(req,res)=>res.json(await P.findByIdAndUpdate(req.params.id,req.body,{new:true}))));
app.delete('/api/products/:id',h(async(req,res)=>{await P.findByIdAndDelete(req.params.id);res.json({ok:true});}));
app.get('/api/inventory/value',h(async(req,res)=>{
  const all=await P.find();
  res.json({totalValue:all.reduce((s,p)=>s+p.quantity*p.price,0)});
}));

app.listen(5000,()=>console.log('Server running: http://localhost:5000'));
