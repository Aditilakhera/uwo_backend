const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const dotenv = require('dotenv');
const Blog = require('./models/Blog');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/uwo_database';

async function run() {
  try {
    console.log("Connecting to:", MONGO_URI.replace(/:[^@]+@/, ":****@"));
    await mongoose.connect(MONGO_URI);
    
    const count = await Blog.countDocuments();
    console.log(`Total blogs found in collection: ${count}`);
    
    const blogs = await Blog.find();
    console.log("Blogs list:", blogs.map(b => ({ title: b.title, status: b.status, slug: b.slug })));
    
    mongoose.connection.close();
  } catch (err) {
    console.error("Query failed:", err);
  }
}

run();
