
const sum = function(nums, target){
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            
           if (nums[i] + nums [j] === target) return [i,j]
        }
        
    }
}
const res = sum([2,3,4,6],9)

console.log(res)