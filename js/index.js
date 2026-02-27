// While... do while


// while - avval shartni tekshiradi true bo'lsa keyin kod bajariladi 
//while (shart) {... bajariladigan kod}
let i = 0
while(i<5){
    console.log("Raqam " + i);
    i++
    
}

//do - kod bir marta o'qiladi keyin shart tekshiradi
//do{...bajariladigan kod}while(shart)
// let d = 0
// do{
//     console.log("Raqam " + d);
//     d++}
//     while(d < 5)

// let password;
// do{
//     password = prompt("Parol kiriting")

// }while(password !== "123456"
// )
// alert("Togri parol")

let colors = ["red", "green" , "blue", "crimson", "yellow"]
let index = 0
while(index < colors.length){
    console.log(`${index + 1} ${colors[index]}`);
    index++
    
}
    
