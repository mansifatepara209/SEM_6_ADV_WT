//             5
//          5      4
//       5     4      3
//    5     4      3     2
// 5    4      3      2     1


for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let k = 1; k <= 5 - i; k++) {
        row += " ";
    }
    for (let j = 5; j >= 5 - i + 1; j--) {
        row += j + " ";
    }
    console.log(row);
}
