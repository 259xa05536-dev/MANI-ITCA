
# JavaScript Arrays, Loops & Destructuring

Beginner JavaScript practice notes with examples and outputs.

## 1. Creating an Array

```javascript
let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
```

## 2. Array Methods

### push() – Add an element at the end

```javascript
a.push(11);
console.log(a);
```
Returns the new array length.

### pop() – Remove the last element

```javascript
a.pop();
console.log(a);
```
Returns the removed element.

### shift() – Remove the first element

```javascript
a.shift();
console.log(a);
```

### unshift() – Add an element at the beginning

```javascript
a.unshift(1);
console.log(a);
```

### includes() – Check whether an element exists

```javascript
console.log(a.includes(36));
// false
```

### slice() – Extract a portion of an array

```javascript
console.log(a.slice(1, 5));
// [2, 3, 4, 5]
```

The ending index is excluded.
Does not modify the original array.

### splice() – Add or remove elements

```javascript
a.splice(2, 1, 50);
console.log(a);
```

- 2 = Starting index
- 1 = Number of elements to remove
- 50 = New element to insert

Modifies the original array.

## 3. for...in Loop

```javascript
let s = ['a', 'b', 'c', 'd'];

for (let i in s) {
    console.log(i);
}
```

Output:

```text
0
1
2
3
```

`for...in` returns the indexes (keys).

## 4. for...of Loop

```javascript
for (let value of s) {
    console.log(value);
}
```

Output:

```text
a
b
c
d
```

`for...of` returns the actual values.

## 5. forEach()

Used to execute a function for every array element.

```javascript
s.forEach(function(value) {
    console.log(value);
});
```

Using arrow functions:

```javascript
s.forEach((value) => {
    console.log(value);
});
```

Using index:

```javascript
s.forEach((value, index) => {
    console.log(index, value);
});
```

## 6. Array Destructuring

Assigning array elements to variables.

```javascript
let [A, B, C, D] = s;

console.log(A); // a
console.log(B); // b
console.log(C); // c
console.log(D); // d
```

## 7. Object Destructuring

```javascript
let stud = {
    name: "mani",
    age: 20
};
```

Correct destructuring:

```javascript
let { name, age } = stud;

console.log(name); // mani
console.log(age);  // 20
```

Incorrect destructuring:

```javascript
let { na, ag } = stud;
```

Output:

```javascript
undefined
undefined
```

Because `na` and `ag` are not property names in the object.

Using aliases:

```javascript
let { name: na, age: ag } = stud;

console.log(na); // mani
console.log(ag); // 20
```

## 8. map()

`map()` creates a new array by transforming each element.

```javascript
let b = [1, 2, 3, 4];

let sq = b.map((num) => {
    return num * 2;
});

console.log(sq);
```

Output:

```javascript
[2, 4, 6, 8]
```

## 9. filter()

`filter()` creates a new array containing elements that satisfy a condition.

```javascript
let num = sq.filter((n) => {
    return n % 4 === 0;
});

console.log(num);
```

Output:

```javascript
[4, 8]
```

### Understanding the Syntax Error

Incorrect:

```javascript
let num = sq.filter(n) => {
    return n % 4 === 0;
};
```

Correct:

```javascript
let num = sq.filter((n) => {
    return n % 4 === 0;
});
```

The callback must be placed inside the parentheses of `filter()`.

## 10. Difference Between map() and filter()

### map()

Transforms every element.

```javascript
let numbers = [1, 2, 3, 4];

let result = numbers.map(n => n * 2);

console.log(result);
// [2, 4, 6, 8]
```

### filter()

Selects elements based on a condition.

```javascript
let result = numbers.filter(n => n % 2 === 0);

console.log(result);
// [2, 4]
```

### Important Difference

```javascript
let result = numbers.map(n => n % 2 === 0);

console.log(result);
// [false, true, false, true]
```

`map()` returns transformed values, whereas `filter()` returns the original elements that satisfy the condition.

## 11. Quick Reference

| Method | Purpose |
|---|---|
| push() | Add at the end |
| pop() | Remove from the end |
| shift() | Remove from the beginning |
| unshift() | Add at the beginning |
| includes() | Check existence |
| slice() | Extract elements |
| splice() | Add or remove elements |
| for...in | Iterate over keys |
| for...of | Iterate over values |
| forEach() | Execute a function for each element |
| map() | Transform elements |
| filter() | Select matching elements |

## 12. Practice Questions

1. Create an array containing 5 numbers.
2. Add a number using push().
3. Remove the last element using pop().
4. Print all elements using for...of.
5. Print indexes using for...in.
6. Print elements using forEach().
7. Multiply every element by 2 using map().
8. Filter even numbers using filter().
9. Destructure an array into four variables.
10. Create an object and destructure its properties.

---

**End of JavaScript Practice Notes**
