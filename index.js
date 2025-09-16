require('dotenv').config()
// const APPID = process.env.APPID
// const PROTOCOL = process.env.PROTOCOL
// const BASE = process.env.BASE_URL
// const Q = process.env.Q
// const CNT = process.env.CNT
// const UNITS = process.env.UNITS
// const LANG = process.env.IDIOM
const axios = require('axios')
const {
    APPID,
    PROTOCOL,
    BASE_URL,
    Q,
    CNT,
    UNITS,
    IDIOM: LANG
} = process.env

const url = `${PROTOCOL}://${BASE_URL}?appid=${APPID}&q=${Q}&cnt=${CNT}&units=${UNITS}&lang=${LANG}`

// axios.get(url)
// .then((res) => {
//     console.log('Exibindo o corpo da resposta. . .')
//     console.log(res.data)
//     console.log('**************')
//     return res.data.list
// })
// .then((res) => {
//     console.log('Exibindo a lista inteira')
//     console.log(res)
//     console.log('***************')
// })
// .then((res) => {
//     console.log('Iterando sobre a lista')
//     for(let previsao of res){
//         //data
//         console.log(`dt: ${new Date(previsao.dt * 1000).
//         toLocaleStrin()}`)
//         console.log(`Temp min: ${previsao.main.temp_min}`)
//         console.log(`Descrição: ${precisao.weather[0].description}`)
// }
// console.log('************')
// })

// .then((res) => {
//     console.log(res.data)
//     console.log('Exibindo o dt')
//     console.log(new Date(res.data.list[0].dt))
// })