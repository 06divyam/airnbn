const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
.then(() => console.log("connection succesful"))
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const userSchema = new Schema({
  username: String,
  addresses: [
    {
      _id: false,
      location: String,
      city:String,
    },
  ],
});

const User = mongoose.model("Users", userSchema);

const addUsers = async() => {
  let user1 = new User({
    username: "Chapak",
    addresses: [{
      location: "India",
      city: "Pune",
    }],
  });
  
  user1.addresses.push({location: "P441, sant Nagar", city: "London"});
  let result = await user1.save();
  console.log(result);
};

addUsers();