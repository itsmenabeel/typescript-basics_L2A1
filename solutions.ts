// Problem 1
function filterEvenNumbers(inputArray: number[]): number[] {
    const outArray: number[] = [];
    for (const i of inputArray) {
        if (i % 2 === 0) {
            outArray.push(i);
        }
    }
    return outArray;
}

const output1 = filterEvenNumbers([1, 2, 3, 4, 5, 6])

// Problem 2
function reverseString(inputStr: string): string {
    let outStr: string = "";
    for (let i = inputStr.length - 1; i >= 0; i--) {
        outStr += inputStr[i];
    }
    return outStr;
}

const output2 = reverseString("typescript");

// Problem 3
type StringOrNumber = string | number;

function checkType(input: StringOrNumber): string {
    if (typeof input === "string") {
        return "String";
    } else {
        return "Number";
    }
}

const output3_1 = checkType("Hello");
const output3_2 = checkType(42);

// Problem 4
function getProperty <X, Y extends keyof X> (obj: X, key: Y): X[Y] {
    return obj[key];
}

const user = { id: 1, name: "John Doe", age: 21 };
const output4 = getProperty(user, "name");

// Problem 5
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book, isRead: boolean = true): Book & { isRead: boolean } {
    return { ...book, isRead };
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
const output5 = toggleReadStatus(myBook);

// Problem 6
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A");
const output6 = student.getDetails();

// Problem 7
function getIntersection(arr1: number[], arr2: number[]): number[] {
    const out: number[] = [];
    const seen: number[] = [];
    for (const item of arr1) {
        if (arr2.includes(item) && !seen.includes(item)) {
            out.push(item);
            seen.push(item);
        }
    }
    return out;
}

const output7 = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);