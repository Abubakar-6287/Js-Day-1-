// ===============================
// DAY 1 – JavaScript Fundamentals
// ===============================

// --------------------------------
// Difference between == and ===
// --------------------------------
// ==  (Loose equality) compares only values and allows type coercion.
// === (Strict equality) compares both value and data type.
// === is safer and recommended in modern JavaScript.

console.log(5 == "5");   // true
console.log(5 === "5");  // false

// --------------------------------
// Difference between var, let and const
// --------------------------------
// var:
// - Function scoped
// - Hoisted with undefined
// - Allows redeclaration and reassignment
// - Can cause bugs

// let:
// - Block scoped
// - Hoisted but in Temporal Dead Zone
// - Allows reassignment
// - Does NOT allow redeclaration

// const:
// - Block scoped
// - Must be initialized
// - Does NOT allow reassignment
// - Best choice by default

var x = 10;
let y = 20;
const z = 30;

// --------------------------------
// What is Execution Context?
// --------------------------------
// Execution Context is the environment where JavaScript code is executed.
// Every execution context has:
// 1. Memory (Variable Environment)
// 2. Code Execution Phase
// JavaScript creates a Global Execution Context first.

console.log("Execution Context Example");

// --------------------------------
// Creation Phase and Execution Phase
// --------------------------------
// Creation Phase:
// - Memory is allocated
// - Variables declared with var get undefined
// - let and const go to Temporal Dead Zone
// - Functions are stored completely

// Execution Phase:
// - Code runs line by line
// - Variables get actual values
// - Functions are executed

function greet() {
  console.log("Hello");
}

greet();

// --------------------------------
// What is Hoisting?
// --------------------------------
// Hoisting is JavaScript's behavior of moving declarations
// to the top of their scope during the creation phase.
// Only declarations are hoisted, not initializations.

console.log(a); // undefined
var a = 10;

// let and const hoisting example (will cause error if accessed before declaration)
// console.log(b);
// let b = 20;

// --------------------------------
// undefined vs not defined vs NaN
// --------------------------------
// undefined:
// - Variable declared but value not assigned

// not defined:
// - Variable never declared
// - Causes ReferenceError

// NaN:
// - Result of invalid mathematical operation
// - Data type is number

let m;
console.log(m); // undefined

// console.log(n); // not defined (ReferenceError)

console.log("abc" * 2); // NaN

// --------------------------------
// How many operators do we have in JavaScript?
// --------------------------------
// JavaScript operators are broadly classified into:

// 1. Arithmetic Operators (+, -, *, /, %, **)
// 2. Assignment Operators (=, +=, -=, *=, /=)
// 3. Comparison Operators (==, ===, !=, !==, >, <)
// 4. Logical Operators (&&, ||, !)
// 5. Bitwise Operators (&, |, ^, ~)
// 6. Ternary Operator (condition ? true : false)
// 7. Type Operators (typeof, instanceof)

let num1 = 10;
let num2 = 20;
console.log(num1 + num2); // Arithmetic
console.log(num1 > num2); // Comparison

// --------------------------------
// Scope in JavaScript
// --------------------------------
// Scope defines where a variable can be accessed.

// Local Scope:
// Variables declared inside a function.

function localScopeExample() {
  let localVar = "I am local";
  console.log(localVar);
}

localScopeExample();

// --------------------------------
// Block Scope
// --------------------------------
// Variables declared with let and const inside {} are block scoped.

if (true) {
  let blockVar = "I am block scoped";
  console.log(blockVar);
}

// console.log(blockVar); // Error

// --------------------------------
// Functional Scope
// --------------------------------
// Variables declared with var are function scoped.

function functionScopeExample() {
  if (true) {
    var funcVar = "I am function scoped";
  }
  console.log(funcVar); // accessible
}

functionScopeExample();

// --------------------------------
// Scope Chain
// --------------------------------
// Scope Chain is the process by which JavaScript searches
// for variables from local scope to global scope.

let globalValue = 100;

function outerFunction() {
  let outerValue = 200;

  function innerFunction() {
    let innerValue = 300;
    console.log(globalValue); // found in global
    console.log(outerValue);  // found in outer
    console.log(innerValue);  // found locally
  }

  innerFunction();
}

outerFunction();
