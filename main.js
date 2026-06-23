// start global variables //
let randomImage = localStorage.getItem("random-image") !== null ? localStorage.getItem("random-image") : "1"
// end global variables //


// start settings //
// select elements
let settings = document.querySelector(".settings")
let settingsIcon = settings.querySelector(".icon-container")
let colorsEles = settings.querySelectorAll(".colors-option .options-container div")
let backEles = settings.querySelectorAll(".random-background .options-container div")
let chooseImgEle = settings.querySelector(".choose-image")
let arrows = chooseImgEle.querySelectorAll(".options-container div:not(.image-num)")
let imageNumEle = chooseImgEle.querySelector(".options-container .image-num span")

// variables
let intState = localStorage.getItem("bg-option") !== null ? localStorage.getItem("bg-option") : "on";

// function
function toggleSettings() {
    settings.classList.toggle("hide")
}
function backForColors() {
    colorsEles.forEach((ele) => {
        ele.style.backgroundColor = ele.dataset.color
        ele.addEventListener("click",(e) => {
            handleActive(colorsEles, e.target)
            handleColors(e.target)
        })
    })
}
function handleActive(elesList, clickedEle) {
    // remove active class from all Elements
    elesList.forEach((ele) => {
        if (ele.classList.contains("active")) ele.classList.remove("active")
    })

    // add active to the clicked element
    clickedEle.classList.add("active")
}
function handleColors(clickedEle) {
    // change the root variable value
    document.documentElement.style.setProperty("--main-color", clickedEle.dataset.color)

    // add the value to local storage
    localStorage.setItem("color-option", clickedEle.dataset.color)
}
function checkLocalForColor() {
    if (localStorage.getItem("color-option") !== null) {
        document.documentElement.style.setProperty("--main-color", localStorage.getItem("color-option"))
        let choosenEle = document.querySelector(`.settings .colors-option .options-container div[data-color="${localStorage.getItem("color-option")}"]`)
        handleActive(colorsEles, choosenEle)
    } 

}
function chooseBgOption() {
    backEles.forEach((ele) => {
        ele.addEventListener("click", (e) => {
            handleActive(backEles, e.target)

            intState = e.target.dataset.option
            localStorage.setItem("bg-option", e.target.dataset.option)

            if (e.target.dataset.option === "on") {
                changeBackground()
                chooseImgEle.style.display = "none"
            } else {
                chooseImgEle.style.display = "block"
                imageNumEle.innerHTML = randomImage
            }
        })
    })
}
function checkLocalForBg() {
    if (localStorage.getItem("bg-option") !== null) {
        let choosenEle = document.querySelector(`.settings .random-background .options-container .${localStorage.getItem("bg-option")}`)
        if (choosenEle.dataset.option === "off") chooseImgEle.style.display = "block"
        handleActive(backEles, choosenEle)
    }
}


// body
checkLocalForBg()
checkLocalForColor()
backForColors()
chooseBgOption()


settingsIcon.addEventListener("click", toggleSettings)

// end settings //

// start header //
// select elements
let menu = document.querySelector(".header .container .menu")
let linksContainer = document.querySelector(".header .container .links")

// variables

// function
function closeMenu(clickedEle) {
    if (clickedEle !== menu) {
        if (linksContainer.classList.contains("show")) linksContainer.classList.remove("show")
    }
}
// body
menu.addEventListener("click", () => {
    linksContainer.classList.toggle("show")
})
document.addEventListener("click", (e) => closeMenu(e.target))
// end header //

// start landing //
// select elements
let landingEle =  document.querySelector(".landing")

// variables
let imagesNames = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"]
let biggestNum = imagesNames.slice(-1)[0]

// function
function changeBackground() {
    let changeBackgroundInt = setInterval(() => {
        if (intState === "on") {
            changeImageProcess()
        } else {
            clearInterval(changeBackgroundInt)
        }
    }, 10000);
}
function changeImageProcess(status = "default") {
    if (status === "default") randomImage = imagesNames[Math.trunc(Math.random() * imagesNames.length)]
    landingEle.style.backgroundImage = `url(images/${randomImage}.jfif)`
    localStorage.setItem("random-image", randomImage)
}
function chooseImage() {
    arrows.forEach((arrow) => {
        arrow.addEventListener("click", () => {
            arrow.className === "left-arrow" ? randomImage-- : randomImage++
            if (randomImage < 1) {
                randomImage = biggestNum
            } else if (randomImage > 14) {
                randomImage = 1
            }
            changeImageProcess("not default")
            imageNumEle.innerHTML = `${randomImage}`

        } ) 
    })
}
// body
changeBackground()
changeImageProcess("not default")
chooseImage()

imageNumEle.innerHTML = randomImage



// end landing //
// start our-skills //

// select elements
let ourSkillsEle = document.querySelector(".our-skills")
let spanEles = ourSkillsEle.querySelectorAll(".container .skill-container .progress span")

// variables

// function
function setColor() {
    spanEles.forEach((spanEle) => {
        spanEle.style.backgroundColor = `${spanEle.dataset.color}`
    })
}
function handleOurSkills() {
    if ( scrollY >= (ourSkillsEle.offsetTop - 500) ) {
        spanEles.forEach((spanEle) => {
            spanEle.style.width = spanEle.dataset.width
        })
    }
}

// body
setColor()

document.addEventListener("scroll", handleOurSkills)

// end our-skills //
// start gallery //

// select elements
let images = document.querySelectorAll(".gallery .container img")

// variables

// function
function createPopup(img) {
    let overlay = document.createElement("div")
    overlay.className = "overlay"
    overlay.style.cssText = "display: flex; justify-content: center; align-items: center; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.5); z-index: 100;"
    overlay.addEventListener("click", () => {
        overlay.remove()
    })

    let createdImg = document.createElement("img")
    createdImg.src = img.src
    createdImg.style.cssText = "padding: 2px; width: 800px; max-width: 95%; background-color: var(--main-color); box-shadow: 0 0 15px var(--main-color);"
    overlay.append(createdImg)

    document.body.append(overlay)
}

// body
images.forEach((img) => {
    img.addEventListener("click",() => createPopup(img))
})
// end gallery //
