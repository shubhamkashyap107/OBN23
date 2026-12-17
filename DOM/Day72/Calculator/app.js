const parent = document.getElementById("keypad")
const display = document.getElementById("display")


parent.addEventListener("click", (e) => {
    if(e.target.nodeName == "DIV")return

    if(e.target.classList.contains("num"))
    {
        display.innerText += e.target.innerText   
    }


    if(e.target.classList.contains("op"))
    {
        if(display.innerText == "" )return
        let temp = display.innerText[display.innerText.length - 1] 
        

        if(temp == ".")
        {
            display.innerText = display.innerText.slice(0, display.innerText.length - 1)
        }


        if(["+", "-", "*", "/", "%", "**"].includes(temp))
        {
            display.innerText = display.innerText.slice(0, display.innerText.length - 1) + e.target.innerText
            return
        }

        

        if(e.target.innerText == "=")
        {
            // solve
            const result = eval(display.innerText)
            display.innerText = result
            return
        }
        display.innerText += e.target.innerText   
    }

    if(e.target.classList.contains("clr"))
    {
       if(e.target.innerText == "AC")
       {
            display.innerText = ""
       }
       else
       {
            display.innerText = display.innerText.slice(0, display.innerText.length - 1)
       }
    }

    if(e.target.classList.contains("dec"))
    {
        if(display.innerText == "")
        {
            display.innerText = "0."
        }


        let temp = display.innerText[display.innerText.length - 1] 
        if(["+", "-", "*", "/", "%", "**"].includes(temp))
        {
            display.innerText +=  "0."
        }


        let arr = display.innerText.split(/\*\*|[+\-*/%^]/)
        console.log(arr)
        
        if(!arr[arr.length - 1].includes("."))
        {
            display.innerText += "."
        }
    }


})
