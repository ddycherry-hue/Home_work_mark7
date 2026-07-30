const stars = [10,5,8,1,4]

const star = stars.map(num => {
     return "★".repeat(num)})


console.log("stars =>", star);  


const names = ["Mark", "Aleksandr", "Yuldus"]

const name = names.map (str => {
     return str.length >= 6 ? str.slice(0, 5) + "_" : str
})

console.log(name);

let moneys = ["100$", "50$", "20$", "80"]

const money = moneys.map(item => {
     let num = parseFloat(item)
     return num * 30 + "som"
})

console.log(money);

const nameIY = ["Afrodita", "Evgeniy", "Kakashkin", "Yemlampiy", ""]

const filterName = nameIY.filter(nameIY => {
     return nameIY.endsWith("iy")
})
console.log(filterName);

const phoneNumerials = ["0709283748", "0555909508", "0349534", "2131432" ]

const phoneNumFilter = phoneNumerials.filter(phoneNumerials => {
     return phoneNumerials.startsWith("0") && phoneNumerials.length === 10
})

console.log("Phone number =>", phoneNumFilter);

























