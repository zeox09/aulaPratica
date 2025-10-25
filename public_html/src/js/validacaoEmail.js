/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
function validar(){
    let email = $("#email").val();

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        $("#email").val("");
        $("#email").attr("placeholder", "Ingresa un email"); 
        $("#email").focus(); 
        console.log("Email vacío detectado");
    } else if (!regexEmail.test(email)) {
        $("#email").val("");
        $("#email").attr("placeholder", "ingresa un email valido");
        $("#email").focus();
        console.log("Email inválido detectado");
    } else {
        console.log("Email válido:", email);
    }
}
function validarSenha(){
    let senha =$("#senha").val();
    if(senha ===""){
        $("#senha").val("");
        $("#senha").attr("placeholder","A senha não pode estar vacia");
    }
}