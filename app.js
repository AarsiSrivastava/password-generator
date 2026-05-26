function generatePassowrd() {
    const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?",
        "/"];
    let password="";
    for(let i=1;i<=15;i++)
    {
        let randomIndex=Math.floor(Math.random()*(characters.length))
       password+=characters[randomIndex];
    }
    return password;
}
function init()
{
let generateBtn=document.querySelector('.generator');
generateBtn.addEventListener('click',()=>{
let password1=generatePassowrd();
let password2=generatePassowrd();
displayPassword(password1,password2)
})
}

function displayPassword(password1,password2)
{
 let displayScreen=document.querySelectorAll('.btn');
displayScreen[0].textContent=password1;
displayScreen[1].textContent=password2;
}
init();