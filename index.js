const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

const filePath = "./users.json";

const readUsers = () => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

const writeUsers = (users) => {
  fs.writeFileSync(filePath, JSON.stringify(users, null));
};

//////////////////// 1- post //////////////////
app.post("/user", (req, res) => {
  let users = readUsers();

  const name = req.body.name;
  const age = req.body.age;
  const email = req.body.email;

  for (let id in users) {
    if (users[id].email === email) {
      return res.json({
        message: "Email already exists.",
      });
    }
  }

  let newId = 1;

  for (let id in users) {
    if (Number(id) >= newId) {
      newId = Number(id) + 1;
    }
  }

  users[newId] = {
    id: newId,
    name: name,
    age: age,
    email: email,
  };

  writeUsers(users);

  res.json({
    message: "User added successfully.",
  });
});

//////////////////// 2- patch  //////////////////////////

app.patch("/user/:id", (req, res) => {
  let users = readUsers();

  const userId = req.params.id;

  if (!users[userId]) {
    return res.json({
      message: "User ID not found.",
    });
  }

 
  if (req.body.name !== undefined) {
    users[userId].name = req.body.name;
  }

  if (req.body.age !== undefined) {
    users[userId].age = req.body.age;
  }

  if (req.body.email !== undefined) {
    users[userId].email = req.body.email;
  }

  writeUsers(users);

  res.json({
    message: "User updated successfully.",
  });
});

/////////////// 3- delete  ///////////////////////

app.delete("/user/:id", (req, res) => {
  let users = readUsers();

  const userId = req.params.id;

  if (!users[userId]) {
    return res.json({
      message: "User ID not found.",
    });
  }

  delete users[userId];

  writeUsers(users);

  res.json({
    message: "User deleted successfully.",
  });
});


/////// 4- GET USER BY NAME ///////////


app.get("/user/getByName", (req, res) => {
  const users = readUsers();

  const userName = req.query.name;

  for (let id in users) {
    if (users[id].name === userName) {
      return res.json(users[id]);
    }
  }

  res.json({
    message: "User name not found.",
  });
});


//////// 5- get all users ///////////////

app.get("/user", (req, res) => {
  const users = readUsers();

  let result = "[";
  let first = true;

  for (let id in users) {
    if (first === false) {
      result += ",";
    }

    result += JSON.stringify(users[id]);
    first = false;
  }

  result += "]";

  res.type("json").send(result);
});


//////6- GET filter users by min age/////////////

app.get("/user/filter", (req, res) => {
  const users = readUsers();

  const minAge = Number(req.query.minAge);

  let result = "[";
  let first = true;

  for (let id in users) {
    if (users[id].age >= minAge) {
      if (first === false) {
        result += ",";
      }

      result += JSON.stringify(users[id]);
      first = false;
    }
  }

  result += "]";

  if (first === true) {
    return res.json({
      message: "no user found",
    });
  }

  res.type("json").send(result);
});


/////////// 7- get user by id //////////////// 

app.get("/user/:id", (req, res) => {
  const users = readUsers();

  const userId = req.params.id;

  if (!users[userId]) {
    return res.json({
      message: "User not found.",
    });
  }

  res.json(users[userId]);
});



app.listen(3000, () => {
  console.log("Server running on port 3000");
});
