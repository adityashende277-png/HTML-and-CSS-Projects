//Main Calculator Function using switch
function calculator(a,b,operator){
    switch(operator){
        case '+':
            return a+b;
        case '-':
            return a-b;
        case '*':
            return a*b;
        case '/':
            return a/b;
        case '%':
            return a%b;
        case '**':
            return a**b;
        default:
            "Invalid Operator";
    }
}
console.log("10 ** 5 = ", calculator(5,10,'**')); 