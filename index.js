const express = require('express');
const cors = require('cors');
const knex = require('knex');
require('dotenv').config();
const db = knex({
    client: 'pg',
    connection: {
        host: process.env.DATABASE_HOST,
        user: process.env.DATABASE_USERNAME,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE,
    },
});
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
// CORS implemented so that we don't get errors when trying to access the server from a different server location
app.use(cors());

// GET: Fetch all food from the database
app.get('/', (req, res) => {
    db.select('*')
        .from('food')
       .then((data) => {
      // Create an array to store the formatted food items
      const formattedFoodItems = []; 
      data.forEach((food) => {
        // Build the string for each food item and push it to the array
        formattedFoodItems.push(`${food.name}`);
      });
      // Join the array elements with a newline character and send a single response
      res.send(formattedFoodItems.join('<br/>')); 
    })
        .catch((err) => {
            console.log(err);
        });
});
// GET: Fetch food by foodId from the database
app.get('/:foodId', (req, res) => {
    var foodId = req.params.foodId;
    foodId=parseInt(foodId,10);
    db.select('*')
        .from('food')
        .where('food_id', '=', foodId)
        .then((data) => {
            data.forEach((food) => {
                console.log("Printing food with id:%d",foodId);
                console.log(food.name); // Access a specific property, e.g., 'title'
                res.send(`Printing food with id ${foodId} : ${food.name}`);
                //res.send(food.name);
    });
        })
        .catch((err) => {
            console.log(err);
        });
});
// POST: Create food and add them to the database
app.post('/add-food', (req, res) => {
    const { foodName} = req.body;
    db('food')
        .insert({
            name:'Dumplings',
        })
        .then(() => {
            console.log('Food Added');
            return res.json({ msg: 'Food Added' });
        })
        .catch((err) => {
            console.log(err);
        });
});
// DELETE: Delete food by foodId from the database
app.delete('/delete-food', (req, res) => {
    const foodId = req.body;
    const foodIdToDelete = Number(foodId.foodId);
    console.log(foodIdToDelete);
    db('food')
        .where('food_id', '=', foodIdToDelete)
        .del()
        .then(() => {
            console.log('Food Deleted');
            return res.json({ msg: 'Food Deleted' });
        })
        .catch((err) => {
            console.log(err);
        });
});
// PUT: Update food by foodId from the database
app.put('/update-food', (req, res) => {
    db('food')
        .where('food_id', '=', 54)
        .update({ name: 'Soup' })
        .then(() => {
            console.log('Food Updated');
            return res.json({ msg: 'Food Updated' });
        })
        .catch((err) => {
            console.log(err);
        });
});
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}, http://localhost:${port}`));
app.get('/', (req, res) => {
        res.sendFile(__dirname+'/index.html');
    });
