var profileimg = document.querySelector('#profileimg')
var fullname = document.querySelector('#fullname')
var emailaddress = document.querySelector('#emailaddress')
var phoneno = document.querySelector('#phoneno')
var city = document.querySelector('#city')

profileimg.src = ''
fullname.innerHTML = ''
emailaddress.innerHTML = ''   
phoneno.innerHTML = ''
city.innerHTML = ''

async function getUser(){
    const res = await axios.get('https://randomuser.me/api')
    const result = res.data.results[0]
    console.log(result)

    emailaddress.innerHTML = result.email
    fullname.innerHTML = `${result.name.title}.${result.name.first} ${result.name.last}`
    phoneno.innerHTML =result.cell
    city.innerHTML = result.location.city
    profileimg.src = result.picture.large
}
 getUser() 