const password = prompt ('Enter your password');

if (password.length >= 6) {

  if (password.indexOf(' ') === -1) {

  console.log ('Valid password')

} else {console.log ('password must not contain space')}
  

} else {console.log ('password length must be more than 6 characters')}