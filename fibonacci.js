// ques 2 - Fibonacci Number
// Fibonacci series ->0, 1, 1, 2, 3, 5, 8....


var fib = function(n){
//     const arr = [0,1];

//     for(let i = 2; i <= n; i++) {
//         arr.push(arr[i-1] + arr [i-2])

//     }
//    return arr[n];

return n <= 1 ? n : fib(n-1) + fib(n-2)
    

}

// fib(5)
console.log(fib(5))





