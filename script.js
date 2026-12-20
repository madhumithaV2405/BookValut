//selecting popup box, popup overlay , button
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var button = document.getElementById("add-popup")

button.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})

//selection cancel button
 var cancelbutton = document.getElementById("cancel")
 cancelbutton.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
 })

 // seleting container, add, book-title-input , book-Author-input , book-description-input

 var container = document.querySelector(".container")
 var addbook=document.getElementById("add")
 var title=document.getElementById("book-title-input")
 var author=document.getElementById("book-Author-input")
 var description=document.getElementById("book-description-input")

 addbook.addEventListener("click",function(event){
    event.preventDefault()
    if(title.value.trim()==="" || author.value.trim()==="" || description.value.trim()==="")
{
    alert("Please fill all the details")
    return
}
    var div=document.createElement("div")
    div.setAttribute("class","book-container ")
    div.innerHTML=`<h2>${title.value}</h2>
          <h5>${author.value}</h5><br>
          <p>${description.value}</p>
          <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"

 })
 function deletebook(event){
    event.target.parentElement.remove()
 }

 