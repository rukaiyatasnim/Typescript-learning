# TypeScript Blog Post (Bangla)

### **1️- TypeScript-এ Interfaces এবং Types-এর মধ্যে পার্থক্য**

TypeScript-এ `interface` এবং `type` দুটোই টাইপ ডিফাইন করার জন্য ব্যবহার করা হয়, কিন্তু এদের মধ্যে কিছু গুরুত্বপূর্ণ পার্থক্য রয়েছে:  

1. **Declaration Merging**  
   - `interface` এর ক্ষেত্রে একই নামের interface একাধিকবার declare করলে সব property merge হয়ে যায়।  
   - `type` এর ক্ষেত্রে একাধিক declare করলে error দেয়।  

2. **Union এবং Intersection Support**  
   - `type` ব্যবহার করে union (`|`) এবং intersection (`&`) টাইপ তৈরি করা যায়।  
   - `interface` শুধু extend করে inheritance করতে পারে।  

3. **Class Implementation**  
   - `interface` সহজে class implement করতে পারে।  
   - `type` direct implement করা যায় না, শুধু intersection করে workaround করা যায়।  

---

### **2️⃣ keyof Keyword এবং ব্যবহার**

`keyof` TypeScript-এ একটি object's সব key-এর union type বের করার জন্য ব্যবহার করা হয়। এটি object-এর property নামগুলোকে টাইপ হিসেবে ধরে রাখে।  

**উদাহরণ:**  
```ts
type Person = {
  name: string;
  age: number;
  email: string;
};

type PersonKeys = keyof Person;
// PersonKeys হবে "name" | "age" | "email"

const key1: PersonKeys = "name";   // valid
const key2: PersonKeys = "age";    // valid
// const key3: PersonKeys = "gender"; // invalid
