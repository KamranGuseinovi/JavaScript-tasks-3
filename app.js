/*
let kod = Number(prompt("PIN kodu daxil et"))
let i = 1
while( kod !== 4821){
    kod = Number(prompt("PIN kodu birdaha daxil et"))
    i++
}if(i === 1){
    console.log("Tebrikler " + i +"-defeye tapdin Kart açıldı! Hesabınıza 1000 manat bonus köçürüldü")
}else if( i < 4){
    console.log("Tebrikler " +i+ "-defeye tapdin Kart açıldı! Hesabınıza 500 manat bonus köçürüldü")
}else if( i < 6 ){
    console.log("Tebrikler " +i  +  "-defeye tapdin Kart açıldı! Hesabınıza 100 manat bonus köçürüldü")
}else{
    console.log(  i+ "-defeye tapdigin ucun Kart Hesabınızdan 50 manat cixildi")
}
*/
// ----------------------------------------------------------TASK 2
/*
let eded = Number(prompt("ededi daxil et"))
let i = 1
let cem = 0
for(i ; i <= eded ; i++){
    cem =  cem + i**2
}
console.log(cem)
*/
// --------------------------------------------TASK 3
/*
let ulduz = prompt("daxil edin")
let i = 0
let result = ""

while(i < ulduz.length){
    result += ulduz[i]
    console.log(result)
    i++
}
*/
// ------------------------TASK 4
/*
let eded = Number(prompt("ededi daxil et"))
let quvvet = Number(prompt("quvveti daxil et"))
let hasil = 1
let i = 1
for(i; i<=quvvet; i++){
    hasil = hasil * eded 
}console.log(hasil)
*/
// -----------------------TASK 5
/*
let eded = Number(prompt("ededi daxil edin"))
let i = 0
let result = 0
while(eded<100 || eded>999){
    eded=Number(prompt("ededi duzgun daxil et 99-999"))
}
while( eded >= 100){
    eded-=13
    console.log(eded)
    i++
}console.log("son deyer "+eded+" addim-"+i)
*/
// ------------------------------TASK 6
/*
let ad = String(prompt("adinizi qeyd edin"))
let eded = Number(prompt("ededi qeyd edin"))
let i = 1
while( i <= eded){
    console.log( i + ". Salam, " + ad)
    i++
}
*/
// ---------------------TASK 7
/*
let eded = 95
let i = 15
while( i <= eded){
    console.log(i)
    i+=10
}
*/
// ------------------------TASK 8
/*
let eded = 98
let i = 10
let cem = 0
while( i <= 98){
    cem+=i
    i+=2
}console.log(cem)
*/
// -------------------------------TASK 9
/*
let eded = Number(prompt("ededi daxil ele"))
let i = 10
let cem = 0
let say = 0
while (i<=99){
    if( i % eded === 0){
        console.log(i)
        say++
        cem+=i
    }
    i++
    
}console.log(`Sayi: ${say} , Cemi ${cem}`)
*/
// ----------------------------------TASK 10
/*
let eded= Number(prompt("ededi daxil et"))
while(eded >= 0){
    if(eded % 2 === 0){
        console.log(eded)
    }
    eded--
}
*/
// ---------------------TASK 11

//                                    YAZA BILMEDIM!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

// ------------------------TASK 12
/*
let ad = prompt("adinizi daxil edin:")
while (ad === "") {
    alert("ad boş ola bilmez") 
    ad = prompt("adinizi yenidən daxil edin:")
}
if (ad === null) {
    console.log("Ləğv edildi")
} else {
    console.log(`Xoş gəldin, ${ad}!`)
}
*/
// -----------------------------TASK 13
/*
let eded = 15
let i = 1
let hasil = 1
for( i; i <= 15 ; i+=2){
    hasil*=i
}console.log(hasil)
*/
// ----------------------------TASK 14
/*
let metn = prompt("Metni daxil edin")
let yeniMetn = ""
let i = 0
for( i; i< metn.length; i++){
    if( metn[i] === " "){
        yeniMetn += "-"
    }else {
        yeniMetn+=metn[i]
    }
}console.log(yeniMetn)
*/












