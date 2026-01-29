// MongoDB Contact List Checkpoint - Complete Script
// Run this in MongoDB Shell (mongosh) or MongoDB Compass MongoSH tab

// 1. Create database and collection
use contact
db.createCollection("contactlist")

// 2. Insert all documents
db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
])

// 3. Display all contacts
db.contactlist.find()

// 4. Display one contact by ID (replace with actual ID after insertion)
// db.contactlist.findOne({ _id: ObjectId("PASTE_ID_HERE") })

// 5. Display contacts with age > 18
db.contactlist.find({ age: { $gt: 18 } })

// 6. Display contacts with age > 18 AND name containing "ah"
db.contactlist.find({
  age: { $gt: 18 },
  $or: [
    { firstName: { $regex: "ah", $options: "i" } },
    { lastName: { $regex: "ah", $options: "i" } }
  ]
})

// 7. Update Kefi Seif to Kefi Anis
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
)

// 8. Delete contacts aged < 5
db.contactlist.deleteMany({ age: { $lt: 5 } })

// 9. Display final contact list
db.contactlist.find()
