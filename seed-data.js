const mongoose = require("mongoose");
const colors = require("colors");
const dotenv = require("dotenv");
const User = require("./models/auth_model");

// Load env vars
dotenv.config({ path: "./config/config.env" });

// Connect to database
const connectDB = async () => {
  const conn = await mongoose.connect(process.env.LOCAL_DATABASE_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline.bold);
};


const users = [
  {
    name: "Sujan Shrestha",
    email: "sujan.shrestha@softwarica.edu.np",
    username: "sujans",
    password: "password123",
    phoneNumber: "+977-9801234500",
    profilePicture: "default-profile.png",
  },
  {
    name: "Anisha Koirala",
    email: "anisha.koirala@softwarica.edu.np",
    username: "anishak",
    password: "password123",
    phoneNumber: "+977-9801234501",
    profilePicture: "default-profile.png",
  },
  {
    name: "Prakash Adhikari",
    email: "prakash.adhikari@softwarica.edu.np",
    username: "prakasha",
    password: "password123",
    phoneNumber: "+977-9801234502",
    profilePicture: "default-profile.png",
  },
  {
    name: "Sita Tamang",
    email: "sita.tamang@softwarica.edu.np",
    username: "sitat",
    password: "password123",
    phoneNumber: "+977-9801234503",
    profilePicture: "default-profile.png",
  },
  {
    name: "Rohan Gurung",
    email: "rohan.gurung@softwarica.edu.np",
    username: "rohang",
    password: "password123",
    phoneNumber: "+977-9801234504",
    profilePicture: "default-profile.png",
  },
  {
    name: "Mina Rai",
    email: "mina.rai@softwarica.edu.np",
    username: "minar",
    password: "password123",
    phoneNumber: "+977-9801234505",
    profilePicture: "default-profile.png",
  },
  {
    name: "Bibek Khatri",
    email: "bibek.khatri@softwarica.edu.np",
    username: "bibekk",
    password: "password123",
    phoneNumber: "+977-9801234506",
    profilePicture: "default-profile.png",
  },
  {
    name: "Pooja Magar",
    email: "pooja.magar@softwarica.edu.np",
    username: "poojam",
    password: "password123",
    phoneNumber: "+977-9801234507",
    profilePicture: "default-profile.png",
  },
  {
    name: "Arjun Thapa",
    email: "arjun.thapa@softwarica.edu.np",
    username: "arjunt",
    password: "password123",
    phoneNumber: "+977-9801234508",
    profilePicture: "default-profile.png",
  },
  {
    name: "Suman Shahi",
    email: "suman.shahi@softwarica.edu.np",
    username: "sumans",
    password: "password123",
    phoneNumber: "+977-9801234509",
    profilePicture: "default-profile.png",
  },
  {
    name: "Kriti Bhattarai",
    email: "kriti.bhattarai@softwarica.edu.np",
    username: "kritib",
    password: "password123",
    phoneNumber: "+977-9801234510",
    profilePicture: "default-profile.png",
  },
  {
    name: "Nischal Bhandari",
    email: "nischal.bhandari@softwarica.edu.np",
    username: "nischalb",
    password: "password123",
    phoneNumber: "+977-9801234511",
    profilePicture: "default-profile.png",
  },
  {
    name: "Sangita K.C.",
    email: "sangita.kc@softwarica.edu.np",
    username: "sangitak",
    password: "password123",
    phoneNumber: "+977-9801234512",
    profilePicture: "default-profile.png",
  },
];



// Import data
const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    console.log("Data Destroyed...".red.inverse);

    const createdUsers = [];
    for (let i = 0; i < users.length; i++) {
      const userData = {
        ...users[i]
      };
      const user = await User.create(userData);
      createdUsers.push(user);
    }
    console.log(`${createdUsers.length} Users created`.green.inverse);

    


    console.log("\n✅ All data imported successfully!".green.bold);
    console.log("\n📊 Summary:".cyan.bold);

    console.log(`   Users: ${createdUsers.length}`);


    console.log(
      "\n🔑 Login Credentials (All passwords: password123):".yellow.bold
    );
    createdUsers.slice(0, 5).forEach((user) => {
      console.log(`   Email: ${user.email} | Username: ${user.username}`);
    });

    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`.red.inverse);
    process.exit(1);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await connectDB();


    await User.deleteMany();
    console.log("Data Destroyed...".red.inverse);
    process.exit();

  } catch (error) {
    console.error(`Error: ${error}`.red.inverse);
    process.exit(1);
  }
};

// Run functions based on command line argument
if (process.argv[2] === "-i") {
  importData();
} else if (process.argv[2] === "-d") {
  deleteData();
} else {
  console.log("Please use -i to import or -d to delete data".yellow);
  process.exit();
}
