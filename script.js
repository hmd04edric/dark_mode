// const toggleBtn = document.getElementById('theme-toggle');
// const body = document.body;

// if (localStorage.getItem('theme') === ('dark')) {
//     body.classList.add('dark-mode');
// }

// toggleBtn.addEventListener('click', () => {
//     body.classList.toggle('dark-mode')

//     if (body.classList.contains | ('dark-mode')) {
//         localStorage.setItem('theme', 'dark');
//     } else {
//         localStorage.setItem('theme', 'light');
//     }
// });
let theme = localStorage.getItem('theme');
const themeSwitch = document.getElementById('theme-toggle');

const enableDarkmode = () => {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme','dark');

}
const disableDarkmode =() => {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme','light');
}
 
if ('theme' === 'dark') enableDarkmode()
themeSwitch.addEventListener('click' , () =>{
    theme = localStorage.getItem('theme');
    (theme !== 'dark') ? enableDarkmode() : disableDarkmode()
}) 
