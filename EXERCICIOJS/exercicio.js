const botao = document.getElementById("entrar");

botao.addEventListener("click", function() {

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if(email === "" || senha === "") {
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";
    }
    else if(!email.includes("@")) {
        mensagem.textContent = "Digite um e-mail válido!";
        mensagem.style.color = "orange";
    }
    else {
        mensagem.textContent = "Login realizado com sucesso!";
        mensagem.style.color = "green";
    }

});