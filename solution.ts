type Value = string | number | boolean;

const formatValue = (param: Value) => {
    if(typeof param ==="string"){
        return param.toUpperCase()
    }
    else if(typeof param === "number"){
        return param*10
    }
    else if(typeof param ==="boolean"){
        return !param;
    }
    else{
        return undefined;
    }
}

type ArrType = string[] | number[] | boolean[]

const getLength =(value: string | ArrType)=>{
    if(typeof value === 'string'){
        return value.length
    }
    else if(Array.isArray(value)){
        return value.length
    }else{
        return undefined
    }
}

class Person{
    name:string;
    age:number;

    constructor(name:string, age:number){
        this.name = name;
        this.age= age;
    }

    getDetails(){
        return `'Name: ${this.name} Age: ${this.age}'`
    }
}

const person1 = new Person('John Doe', 30);
const person2 = new Person('Alice', 25);

type RatedBook ={
  title:string,
  rating: number
}

const filterByRating =(books:RatedBook[]):RatedBook[]=>{
  return books.filter((book) => book.rating>=4)
}

type User= {
  id:number,
  name:string,
  email:string,
  isActive:boolean,
}

const filterActiveUsers = (users:User[]):User[] =>{
  return users.filter((user) => user.isActive ===true)
}

interface Book{
    title:string;
    author:string;
    publishedYear:number;
    isAvailable :boolean;
}

const printBookDetails = (value:Book)=>{
return `Title: ${value.title} Author:${value.author},publishedYear ${value.publishedYear} , Available: ${value.isAvailable}
`
}

const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};

type ArrayValue = (number | string)[];

const getUniqueValues = (arr1: ArrayValue, arr2: ArrayValue): ArrayValue => {
  let result: ArrayValue = [];

  for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let k = 0; k < result.length; k++) {
      if (arr1[i] === result[k]) {
        found = true;
        break;
      }
    }
    if (!found) {
      result.push(arr1[i]);
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    let found = false;
    for (let k = 0; k < result.length; k++) {
      if (arr2[i] === result[k]) {
        found = true;
        break;
      }
    }
    if (!found) {
      result.push(arr2[i]);
    }
  }

  return result;
};

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number; // optional
};

const calculateTotalPrice = (products: Product[]): number => {
  if (products.length === 0) {
    return 0;
  }

  return products.reduce((total, product) => {
    const basePrice = product.price * product.quantity;

    const finalPrice =
      product.discount !== undefined
        ? basePrice - (basePrice * product.discount) / 100
        : basePrice;

    return total + finalPrice;
  }, 0);
};
