// let n1 = prompt('Enter number1 from: ');
// let n2 = prompt('Enter number2 to: ');

let n1=20;
let n2=30;


for (let i = n1; i <= n2; i++) {
    let isPrime = true;
    if (i == 1) {
        continue;
    }
    for (let j = 2; j < i; j++) {
        if (i % j == 0) {
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        console.log(i);
    }
}