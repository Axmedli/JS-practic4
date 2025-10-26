// const elementsByTagName= Array.from(document.getElementsByTagName("h1"))
// const elementsByClassName= Array.from(document.getElementsByTagName("hello"))
const h1 = document.getElementById("h1")


// h1.innerHTML="<span>New</span>"
// h1.style.color="red"

// h1.classList.add("text-red-500")

// h1.classList.remove("text-red-500")
// const classExists = h1.classList.contains("text-red-500")
// console.log(classExists)


const body = document.getElementById("body")

const darkmode = document.getElementById("darkmode")
const firstnameInput = document.getElementById("firstnameInput")
const lastnameInput = document.getElementById("lastnameInput")
const emailInput = document.getElementById("emailInput")
const passwordInput = document.getElementById("passwordInput")

const registerBtn = document.getElementById("registerBtn")



// darkmode.addEventListene("mouseover",() =>{
//   darkmode.classList.add("cursor-pointer")
// })

const showBtn = document.getElementById("showBtn")
const hideBtn = document.getElementById("hideBtn")

showBtn.addEventListener("click",(e)=>{
e.preventDefault()
hideBtn.classList.replace("hidden","none")
showBtn.classList.toggle("hidden")
passwordInput.setAttribute("type","text")
})

hideBtn.addEventListener("click", (e)=>{
e.preventDefault()
showBtn.classList.replace("hidden","none")
hideBtn.classList.toggle("hidden")
passwordInput.setAttribute("type","password")
})

registerBtn.addEventListener("click" , (e)=>{
  e.preventDefault()
  const userInfo= {
    firstname:firstnameInput.value,
    lastname:lastnameInput.value,
    email:emailInput.value,
    password:passwordInput.value

  }
  console.log(userInfo)
})

darkmode.addEventListener("click",()=>{
  body.classList.toggle("bg-black")
  h1.classList.toggle("text-white")
  darkmode.classList.toggle("text-white")
  const isDarkModeActive = body.classList.contains("bg-black")
  darkmode.innerText= isDarkModeActive ? "Disable Darkmode" : "Enable Darkmode"
  registerBtn.classList.toggle("text-white")
  firstnameInput.classList.toggle("text-white")
  lastnameInput.classList.toggle("text-white")
  emailInput.classList.toggle("text-white")
  passwordInput.classList.toggle("text-white")
  showBtn.classList.toggle("invert")
  hideBtn.classList.toggle("invert")
})

