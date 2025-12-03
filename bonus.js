function majorityElement(nums) {
    const countMap = {}; 
    const n = nums.length;

    for (let num of nums) {
        countMap[num] = (countMap[num] || 0) + 1;
        if (countMap[num] > Math.floor(n / 2)) {
            return num;
        }
    }
}

console.log(majorityElement([3,2,3]));        
console.log(majorityElement([2,2,1,1,1,2,2])); 
console.log(majorityElement([1]));             
