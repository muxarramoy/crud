import { users } from "./data.js";

// function getUserById(id) {
//   const user = users.find((item) => item.id === id);

//   if (user) {
//     return user;
//   } else {
//     return "User not found";
//   }
// }

// console.log(getUserById(3));
// console.log(getUserById(100));
// // 2-masala
// function getUsersByRole(role) {
//   return users.filter((item) => item.role === role);
// }

// console.log(getUsersByRole("admin"));     
// console.log(getUsersByRole("moderator")); 
// console.log(getUsersByRole("guest"));     



// // update



// function updateUser(id, updatedData) {
//   const user = users.find((item) => item.id === id);

//   if (!user) {
//     return "User not found";
//   }

//   // 1. Yoshi 18 dan kichik bo'lsa qabul qilmaymiz
//   if (updatedData.age !== undefined && updatedData.age < 18) {
//     return "Age must be 18 or older";
//   }

//   // 2. Balance manfiy bo'lsa qabul qilmaymiz
//   if (updatedData.balance !== undefined && updatedData.balance < 0) {
//     return "Balance cannot be negative";
//   }

//   // 3. Role faqat ruxsat etilgan 3 tadan biri bo'lishi kerak
//   const allowedRoles = ["admin", "moderator", "user"];
//   if (updatedData.role !== undefined && !allowedRoles.includes(updatedData.role)) {
//     return "Invalid role";
//   }

//   // 4. Email boshqa foydalanuvchida band emasligini tekshiramiz
//   if (updatedData.email !== undefined) {
//     const emailExists = users.some(
//       (item) => item.email === updatedData.email && item.id !== id
//     );
//     if (emailExists) {
//       return "Email already in use";
//     }
//   }

//   const { id: ignoredId, ...safeData } = updatedData;
//   Object.assign(user, safeData);

//   return users;
// }

// // Sinovlar
// console.log("Sinov 1 (Vali age va balance):", updateUser(2, { age: 20, balance: 800 }));
// console.log("Sinov 2 (Madina ism va email):", updateUser(4, { firstName: "Madina", email: "madina.new@gmail.com" }));
// console.log("Sinov 3 (Noto'g'ri role):", updateUser(1, { role: "superadmin" }));



// delete
// function deleteUser(id) {
//   const index = users.findIndex((item) => item.id === id);

//   if (index === -1) {
//     return "User not found";
//   }

//   if (users[index].role === "admin") {
//     return "Cannot delete admin";
//   }

//   users.splice(index, 1);
//   return users;
// }

// // Sinovlar
// console.log("Sinov 1 (id 3 - moderator):", deleteUser(3));
// console.log("Sinov 2 (id 1 - admin):", deleteUser(1));
// console.log("Sinov 3 (id 100 - yo'q):", deleteUser(100));


// yakuniy6


function deleteUser(id) {
  const index = users.findIndex((item) => item.id === id);

  if (index === -1) {
    return "User not found";
  }

  if (users[index].role === "admin") {
    return "Cannot delete admin";
  }

  users.splice(index, 1);
  return users;
}

// Sinovlar
console.log("Sinov 1 (id 3 - moderator):", deleteUser(3));
console.log("Sinov 2 (id 1 - admin):", deleteUser(1));
console.log("Sinov 3 (id 100 - mavjud emas):", deleteUser(100));