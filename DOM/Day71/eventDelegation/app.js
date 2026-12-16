const parent = document.getElementById("cont")

parent.addEventListener("click", (event) => {


    if(event.target.nodeName == "MAIN")
    {
        return
    }


    alert(event.target.innerText + " added to the cart")

    //logic

    // heavy task

})


    //event bubbling and capture
