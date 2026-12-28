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