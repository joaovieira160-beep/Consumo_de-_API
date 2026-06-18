async function consumir_api(){
    let currency = "USD-BRL";
    let api_url = `https://economia.awesomeapi.com.br/json/last/${currency}`
    
    let respostas = await fetch(
    api_url,
    );
let json_respostas = await respostas.json()
console.log(json_respostas)
}



