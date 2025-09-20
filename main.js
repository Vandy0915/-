const password=document.getElementById('password');
const username=document.getElementById('username');
const showpass=document.getElementById('showpassword');
const denglu=document.getElementById('denglu');
const zhuce=document.getElementById('zhuce');
const messageDiv=document.getElementById('message');
showpass.addEventListener('click',()=>{
    if(password.type==='password'){
password.type='text';
showpass.textContent='👁️'
}
else{
    password.type='password';
    showpass.textContent='🔒';
}})
denglu.addEventListener('click',async ()=>{
    try{
        const response=await fetch('https',{
    method:'POST',
    headers: {'Content-type': 'application/json',},
    body:JSON.stringify({
        username:username.value,
        password:password.value})
})
    const data = await response.json();
                    
    if (data.success) {
        showMessage(`登录成功！欢迎回来，${username}。Token: ${data.token.substring(0, 20)}...`, 'success');
    } 
    else {
        showMessage(`登录失败：${data.message}`, 'error');
    }
    }
    catch(error){
        console.error('登录请求错误:', error);
        showMessage(`请求失败：${error.message}`, 'error');
    }
});
zhuce.addEventListener('click',async ()=>{
    try{
        const response=await fetch('https',{
    method:'POST',
    headers: {'Content-type': 'application/json',},
    body:JSON.stringify({
        username:username.value,
        password:password.value})
})
    const data = await response.json();
                    
    if (data.success) {
        showMessage(`注册成功！请返回界面重新登录，${username}。Token: ${data.token.substring(0, 20)}...`, 'success');
    } 
    else {
        showMessage(`注册失败：${data.message}`, 'error');
    }
    }
    catch(error){
        console.error('注册请求错误:', error);
        showMessage(`请求失败：${error.message}`, 'error');
    }
    
});
function showMessage(text, type) {
                messageDiv.textContent = text;
                messageDiv.className = 'message ' + type;
            }
