
const path = require("path");


const express = require("express");
const mysql2 =  require("mysql2");
const router = express.Router();
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

const db = mysql2.createConnection({
  host: "localhost",
  user: "root",
  password: "khushi1328@",
  database: "todo"
});

const abc = db.connect((err) => {
  if (err) {
    console.error("error connecting database:", err);
    return;
  } console.log("connected to the database");

});

app.get("/task", (req, res) => {  const {task, status, deadline} = req.body;
console.log(req.body);
  // db.query("INSERT INTO todo (task, status, deadline) VALUES (?,?,?)",[task, status, deadline],
  //   (err, result) => {
  //     if (err){
  //       console.log("Error inserting data:");
  //     }
  //   else{
  //        res.json(result);
  //       console.log("Data fetched successfully");
  //   }
  //   }
  // );
  res.sendFile(path.join(__dirname, "public",  "addTask.html"));
});


app.get("/show", (req, res) => {
  db.query("select * from todo", (err, results) => {
    if (err) {
      console.log("Error fetch");
    } else {
      res.json(results);
      console.log("data fetch successfully");
    }
  });
});

app.post("/todo", (req, res) => {
  const { task, status, deadline } = req.body;
  db.query("INSERT INTO todo (task, status, deadline) VALUES (?,?,?)",[task, status, deadline],
    (err, result) => {
      if (err){
        console.log("Error inserting data:");
      }
    else{
         res.json(results);
        console.log("Data fetched successfully");
    }
    }
  );
});

app.put("todo/id", (req, res) => {
  const { task, status, deadline } = req.body;
  db.query("UPDATE todo SET task=?, status=?, deadline=? WHERE id=?", [task, status, deadline, id],
    (err) => {
      if (err){
        console.log("Error updating data:");
      }
    else{
         res.json(results);
        console.log("Data Updated successfully");
    }
    }
  );
});

app.delete("todo/id", (req, res) => {
  db.query("DELETE FROM todo WHERE id=?", [id], (err) => {
   if (err){
        console.log("Error deleting data:");
      }
    else{
         res.json(results);
        console.log("Data deleted successfully");
    }
  });
});

app.listen(3020, () => {
  console.log("Server is running on port 3020");
});
