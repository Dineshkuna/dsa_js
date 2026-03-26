let s = "anagram";
let t = "nagaram";

const isAnagram = (s, t) => {
    if(s.length !== t.length) return false;

    return s.split("").sort().join("") === 
           t.split("").sort().join("");
}

const res = isAnagram(s, t);

console.log(res);