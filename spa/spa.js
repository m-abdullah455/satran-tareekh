function loadpage(event){
    event.preventDefault()

    let pages = event.target.getAttribute("href")
   fetch(pages)
   .then(Response=>Response.text())
   .then(data=>{
  

    document.getElementById("res").innerHTML=data


   })

}