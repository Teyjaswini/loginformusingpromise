const cl = console.log;

const loginForm = document.getElementById('loginForm');
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');

function snackbar(msg, icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function onLogin(eve){
    eve.preventDefault();

    let obj = {
        email : emailControl.value,
        password : passwordControl.value
    }
    loginForm.reset();

    login(obj.email,obj.password)
    .then((res) => {
        cl(res)
        snackbar(res.msg,'success')
    })
    .catch((error) => {
        cl(error)
        snackbar(error.msg, 'error')
    })
}

function login(email,password){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            if(email === 'teju@gmail.com' && password === '2828'){
                let data = {
                    userRole : "ADMIN",
                    msg : 'Login Successfully!!!',
                    token : 'Token.......'
                }
                resolve(data)
            }else{
                let error = {
                    msg : 'Invalid Email or Password',
                }
                reject(error)
            }
        }, 1000)
    })
}

loginForm.addEventListener('submit', onLogin)


