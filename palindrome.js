

// Ques 1 - Palindrome

// Input x = 121 - output-true
// Input x = 10 - output-flase


const isPalindrome = function(x){
    
    return x < 0 ? false : (x === +x.toString().split("").reverse().join(""))
}

const res = isPalindrome(10);
console.log(res);


