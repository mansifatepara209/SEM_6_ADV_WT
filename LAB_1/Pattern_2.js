// * * * * *
//  @ @ @ @
//   * * *
//    @ @
//     *

for (let i = 5; i >= 1; i--) {
    let row = " ";
    for(let k = 1;k<=5-i;k++){
        row += " ";
    }
    for (let j = 1; j <= i; j++) {
        if (i % 2 == 0) row += "@ ";
        else row += "* ";
    }
    console.log(row);
}
