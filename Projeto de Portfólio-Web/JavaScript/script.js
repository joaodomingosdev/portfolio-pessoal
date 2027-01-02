// Selecionar o formulário, os campos e as mensagens de erro
const form = document.getElementById("form");
const campos = document.querySelectorAll(".requerid");
const spans = document.querySelectorAll(".span-required");
const EmailRegex = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
form.noValidate = true; // usamos as nossas mensagens

// Validar tudo ao enviar
form.addEventListener("submit", (evento) => {
    const nomeValido = NameValidate();
    const emailValido = EmailValidate();
    const mensagemValida = TextAreaValidate();
    // Só bloqueia o envio se houver algum erro
    if (!nomeValido || !emailValido || !mensagemValida) {
        evento.preventDefault();
    }
});

// Validar enquanto o utilizador escreve
campos[0].addEventListener("input", NameValidate);
campos[1].addEventListener("input", EmailValidate);
campos[2].addEventListener("input", TextAreaValidate);
function setError(index) { // Mostrar o erro do campo
    campos[index].style.border = "1px solid red";
    campos[index].setAttribute("aria-invalid", "true");
    spans[index].style.display = "block";
}
function RemoverError(index) { // Remover o erro do campo
    campos[index].style.border = "1px solid green";
    campos[index].setAttribute("aria-invalid", "false");
    spans[index].style.display = "none";
}

// Mostra ou remove o erro e devolve true se o campo for válido
function validarCampo(index, valido) {
    if (valido) {
        RemoverError(index);
    } else {
        setError(index);
    }
    return valido;
}

// Validando o nome (mínimo de 3 caracteres)
function NameValidate() {
    return validarCampo(0, campos[0].value.trim().length >= 3);
}
// Validando o email
function EmailValidate() {
    return validarCampo(1, EmailRegex.test(campos[1].value.trim()));
}
// Validando a mensagem (mínimo de 9 caracteres)
function TextAreaValidate() {
    return validarCampo(2, campos[2].value.trim().length >= 9);
}