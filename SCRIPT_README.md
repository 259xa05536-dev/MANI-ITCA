# JavaScript Functions and Callbacks

This project demonstrates JavaScript functions, arrow functions, and
callbacks.

## 1. Function with Parameters

A function can accept values (parameters), perform an operation, and
display the result.

``` javascript
function add(a, b) {
    console.log(a + b);
}

add(5, 5); // Output: 10
```

## 2. Function Without Parameters

A function does not need parameters if its values are already defined
inside it.

``` javascript
function multiplication() {
    let c = 2 * 7;
    console.log(c);
}

multiplication(); // Output: 14
```

## 3. Arrow Function

An arrow function is a shorter way to write a function.

``` javascript
const subtraction = (a, b) => {
    console.log(a - b);
};

subtraction(6, 2); // Output: 4
```

## 4. Callback Function

A callback is a function passed as an argument to another function. The
receiving function can call it when needed.

``` javascript
function calculation(a, b, callback) {
    let result = a + b;
    callback(result);
}

function display(value) {
    console.log(value);
}

calculation(5, 2, display); // Output: 7
```

## 5. Understanding the Error

### Code that causes the error

``` javascript
calculation(5, 2);
```

### Error message

``` text
TypeError: callback is not a function
```

### Why does this error happen?

The `calculation` function expects three arguments:

1.  `a` --- the first number
2.  `b` --- the second number
3.  `callback` --- a function to call with the result

When you call `calculation(5, 2)`, you provide only two arguments. The
`callback` parameter is therefore `undefined`.

Inside the function, JavaScript reaches:

``` javascript
callback(result);
```

Because `undefined` is not a function, JavaScript throws the
`TypeError`.

### Correct function call

Pass the `display` function as the third argument:

``` javascript
calculation(5, 2, display);
```

The result is:

``` text
7
```

**Important:** Pass `display`, not `display()`. Writing `display` passes
the function itself. Writing `display()` calls it immediately.

## 6. Complete Example

Save this code as `script.js` and run it with Node.js or in a browser's
developer console.

``` javascript
function add(a, b) {
    console.log(a + b);
}

function multiplication() {
    let c = 2 * 7;
    console.log(c);
}

const subtraction = (a, b) => {
    console.log(a - b);
};

function calculation(a, b, callback) {
    let result = a + b;
    callback(result);
}

function display(value) {
    console.log(value);
}

add(5, 5);                    // 10
multiplication();             // 14
subtraction(6, 2);             // 4
calculation(5, 2, display);    // 7
```

## Key Takeaways

-   Functions help organize reusable code.
-   Parameters allow functions to receive input values.
-   Arrow functions provide a concise function syntax.
-   A callback is a function passed to another function.
-   Make sure to pass a callback when the function expects one.
-   `undefined` in the browser console after a function call is often
    normal: it means the expression did not return a value.
    `console.log()` displays output but does not return that displayed
    value.

## Suggested GitHub Repository

Repository name: `javascript-functions-and-callbacks`

Suggested file structure:

``` text
javascript-functions-and-callbacks/
├── README.md
└── script.js
```
