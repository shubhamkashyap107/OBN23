if(!Array.prototype.binarySearch)
{
    Array.prototype.binarySearch = function(tar)
    {
        let left = 0
        let right = this.length - 1

        while(left <= right)
        {
            let mid = Math.floor((left + right) / 2)

            if(this[mid] == tar)
            {
                return mid
            }
            else if(tar > this[mid])
            {
                left = mid  + 1
            }
            else
            {
                right = mid - 1
            }
        }

        return - 1
    }
}

Array.prototype.sum = function(arr)
{



    return 0
}





const mainTag = document.getElementById("main")



let arr = [1,5,7,9,100]
console.log(arr.binarySearch(7))

arr.sum()



for(let i = 1; i <= 8; i++)
{
    const data = document.createElement("div")
    data.innerText = `data : ${i}`
    mainTag.append(data)
}
