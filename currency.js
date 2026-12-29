const selects = document.querySelectorAll(".currency");
for (let currency in countryList) {
    selects.forEach(select => {
        select.add(new Option(currency, currency))
    });
}

let from=document.getElementById("from_select")
let to=document.getElementById("to_select")
to.value="INR"
from.value="USD"
// from.addEventListener("change",function(){
//     console.log(from.value)

// })
// to.addEventListener("change",function(){
//     // console.log(to.value)
// })

async function get_flag() {
    from.addEventListener("change", function () {
            let fcountryCode = countryList[from.value];
            let newUrl = `https://flags.restcountries.com/v5/w640/${fcountryCode.toLowerCase()}.png`
            document.getElementById("from_flage").innerHTML =
            `<img src="${newUrl}">`
    

    });
    to.addEventListener("change", function () {
        let tcountryCode = countryList[to.value];
        let newUrl = `https://flags.restcountries.com/v5/w640/${tcountryCode.toLowerCase()}.png`
        document.getElementById("to_flage").innerHTML =
            `<img src="${newUrl}">`

    });
    

}
get_flag()

 let amount=document.querySelector("input")
async function convert_currency() {
    // let convert_url='https://v6.exchangerate-api.com/v6/aaa4ecd168a7fc65e4bd66ea/pair/USD/INR/100'
    if (amount.value ==="" || amount.value<=0 ){
        document.querySelector("p").innerHTML="Please Enter Valid Amount. "
        setTimeout(()=>{
            document.querySelector("p").innerHTML=""
        },2000)
        return
    }
     
    try{
        newUrl=`https://v6.exchangerate-api.com/v6/aaa4ecd168a7fc65e4bd66ea/pair/${from.value}/${to.value}/${amount.value   }`
        const response=await fetch(newUrl)
        let data= await response.json()
        console.log(data)
        let convertAmount=data.conversion_rate*amount.value
        console.log(convertAmount)
        document.getElementById("result").innerHTML=amount.value+" "+from.value+ "<strong> ≡ </strong>"+ convertAmount.toFixed(2)+" "+to.value
    }
    catch(error){
        document.querySelector("p").innerHTML="Request faild, Try again."
        console.log(msg)
    }
    finally{
        document.querySelector("p").innerHTML="Currency conversion request completed."
         setTimeout(()=>{
            document.querySelector("p").innerHTML=""
        },2000)
    }

}
    amount.addEventListener("input", function(){
        if(amount.value===""){
                document.getElementById("result").innerHTML=""
        }
    })

