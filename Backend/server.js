//1. initialise the express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;
app.use(cors());

//2. all our app is going to use json
app.use(express.json());

 // 3. Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/ECommerceDB")
.then(() => {
    console.log("MongoDB connected successfully!");

    // Start server after MongoDB connection
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));

//4. Create Customer database schema
const customersSchema = new mongoose.Schema({
    "customerId":Number,
    "name":String,
    "email":String,
    "city":String
})
// 5. Create a Customer model
const Customer = mongoose.model("Customer", customersSchema);

//4. Create Product database schema
const productsSchema = new mongoose.Schema({
    "productId":Number,
    "productName":String,
    "category":String,
    "price":Number,
    "description":String
    
})
// 5. Create a Product model
const Product = mongoose.model("Product", productsSchema);

//4. Create Order database schema
const ordersSchema = new mongoose.Schema({
    "orderId":Number,
    "customerId":Number,
    "productId":Number,
    "status":String,
    "priority":String,
    "dueDate": String,
}, {timestamps: true});

// 5. Create a Order model
const Order = mongoose.model("Order", ordersSchema);

//6. handle the requests
// health check up of the app
app.get("/", (req,res)=>{
    res.send("Welcome to the ECommerce App.")
})
// 7. Add Customer (http://localhost:5000/customers) // method : POST
app.post("/customers",async(req,res)=>{
    const customer = new Customer(req.body);
    const result = await customer.save();
    console.log(result);
    res.send("Customer saved successfully");
})

//8. Fetch all customers (http://localhost:5000/customers) // method : GET
app.get("/customers",async (req,res)=>{
    const output = await Customer.find();
    res.send(output)
})

//9. Fetch Customer by Id -> url parameter (http://localhost:5000/customers/id) // method : GET
app.get("/customers/:id",async (req,res)=>{
    //hard-code data
    //iterate all customer objects find matching customer object with the given id
    //take the id from the url params and convert it into integer using parseInt
    var idd = parseInt(req.params.id);
    //const customer = customers.find(u=> u.customerId === idd);
    const customer = await Customer.findOne({customerId:idd});
    if(!customer){
        return res.status(404).json({error:"customer not found with :  "+idd})
    }
    res.send(customer);
})

//9. Delete Customer by Id (http://localhost:5000/customers/id) // method : DELETE

app.delete("/customers/:id", async (req, res) => {
    try {
        var idd = parseInt(req.params.id);

        const result = await Customer.findOneAndDelete({
            customerId: idd
        });

        if (!result) {
            return res.status(404).json({
                error: "Customer not found with ID: " + idd
            });
        }

        res.status(200).json({
            message: "Deleted successfully with id :"+idd
           
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// 7. Add Product (http://localhost:5000/products) // method : POST
app.post("/products",async(req,res)=>{
    const product = new Product(req.body);
    const result = await product.save();
    console.log(result);
    res.send("Product saved successfully");
})

//8. Fetch all products (http://localhost:5000/products) // method : GET
app.get("/products",async (req,res)=>{
    const output = await Product.find();
    res.send(output)
})

//9. Fetch Product by Id -> url parameter (http://localhost:5000/products/id) // method : GET
app.get("/products/:id",async (req,res)=>{
    //hard-code data
    //iterate all product objects find matching product object with the given id
    //take the id from the url params and convert it into integer using parseInt
    var idd = parseInt(req.params.id);
    //const product = products.find(u=> u.productId === idd);
    const product = await Product.findOne({productId:idd});
    if(!product){
        return res.status(404).json({error:"product not found with :  "+idd})
    }
    res.send(product);
})

//9. Delete Product by Id (http://localhost:5000/products/id) // method : DELETE

app.delete("/products/:id", async (req, res) => {
    try {
        var idd = parseInt(req.params.id);

        const result = await Product.findOneAndDelete({
            productId: idd
        });

        if (!result) {
            return res.status(404).json({
                error: "Product not found with ID: " + idd
            });
        }

        res.status(200).json({
            message: "Deleted successfully with id :"+idd
           
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// 7. Add Order (http://localhost:5000/orders) // method : POST
app.post("/orders",async(req,res)=>{
    const order = new Order(req.body);
    const result = await order.save();
    console.log(result);
    res.send("Order saved successfully");
})

//8. Fetch all orders (http://localhost:5000/orders) // method : GET
app.get("/orders",async (req,res)=>{
    const output = await Order.find();
    res.send(output)
})

//9. Fetch Order by Id -> url parameter (http://localhost:5000/orders/id) // method : GET
app.get("/orders/:id",async (req,res)=>{
    //hard-code data
    //iterate all order objects find matching order object with the given id
    //take the id from the url params and convert it into integer using parseInt
    var idd = parseInt(req.params.id);
    //const order = orders.find(u=> u.orderId === idd);
    const order = await Order.findOne({orderId:idd});
    if(!order){
        return res.status(404).json({error:"order not found with :  "+idd})
    }
    res.send(order);
})

//9. Delete Order by Id (http://localhost:5000/orders/id) // method : DELETE

app.delete("/orders/:id", async (req, res) => {
    try {
        var idd = parseInt(req.params.id);

        const result = await Order.findOneAndDelete({
            orderId: idd
        });

        if (!result) {
            return res.status(404).json({
                error: "Order not found with ID: " + idd
            });
        }

        res.status(200).json({
            message: "Deleted successfully with id :"+idd
           
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

//11. PATCH order by ID (http://localhost:5000/orders/id) // method : PATCH
app.patch("/orders/:id", async(req,res)=>{
    //update the record based on the id, new data will be available in the request body
    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, {$set: req.body},
{new: true});
try{
if (!updatedOrder) {
            return res.status(404).json({
                error: "Order not found"
            });
        }
        console.log(updatedOrder);
        res.status(200).json({
            message: "Order updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

//12. Get by status using request params (http://localhost:5000/ordersbyStatus?status=Shipped)

// Get orders by status using query parameters

app.get("/ordersbyStatus", async (req, res) => {
    try {
        const status = req.query.status;

        if (!status) {
            return res.status(400).json({
                error: "Missing required query parameter: status"
            });
        }

        const result = await Order.find({ status: status }); //where status=incomingValue
        console.log("Filtered orders:", result);

        res.json(result);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
//13. Get by priority using request params (http://localhost:5000/ordersbyPriority?priority=High)

app.get("/ordersbyPriority", async (req, res) => {
    try {
        const priority = req.query.priority;

        if (!priority) {
            return res.status(400).json({
                error: "Missing required query parameter:"+priority
            });
        }

        const result = await Order.find({ priority: priority });
        console.log("Filtered orders:", result);

        res.json(result);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//14,15. Sorting of orders based on createdAt ascending and descending (http://localhost:5000/ordersSort?sort=latest or http://localhost:5000/ordersSort?sort=oldest) // method : GET

app.get('/ordersSort', async (req, res) => {
    try {
        let orders;

        if (req.query.sort === 'latest') {
            orders = await Order.find().sort({ createdAt: -1 });
        }
        if(req.query.sort === 'oldest'){
            orders = await Order.find().sort({createdAt : 1});
        }

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 16. Fetch a Count of no of documents in orders collection (http://localhost:5000/ordersStats) // method : GET
app.get("/ordersStats", async (req, res) => {
    const output = await Order.countDocuments();
    res.json(output);
});
// 17. Limit, Skip the documents by n 
app.get("/ordersLimit", async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 5;

        const orders = await Order.find().limit(limit);
        //const orders = await Order.find().skip(skip);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});