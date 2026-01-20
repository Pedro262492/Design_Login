

var senhacorreta = "1234"
var usercorreto = "admin"
var mensagem = document.getElementById("mensagem")

var fazerlogin = document.getElementById("fazerlogin")

fazerlogin.onclick = function (){
var user = document.getElementById("User").value;
var senha = document.getElementById("password").value;


if(
    user == usercorreto && senha == senhacorreta
){
    alert("Login realizado com sucesso!")
       mensagem.classList.add("mensagem");
   mensagem.classList.remove("mensagem_apareceu");

}

else {
   mensagem.classList.remove("mensagem");
      mensagem.classList.add("mensagem_apareceu");
}
}

function noturno(){
    var quadro = document.getElementById("quadro");
    var video = document.getElementById("video");
        var video_noturno = document.getElementById("video_noturno");

        video_noturno.classList.add("ativo");
                video_noturno.classList.remove("nao_ativo");

                var tema_noturno = document.getElementById("tema_noturno")
var tema_claro = document.getElementById("tema_claro")

                tema_noturno.classList.remove("ativo");
tema_noturno.classList.add("nao_ativo");

 tema_claro.classList.add("ativo");
tema_claro.classList.remove("nao_ativo");

quadro.classList.add("quadro_login_noturno");
quadro.classList.remove("quadro_login")
}

function claro(){
        var quadro = document.getElementById("quadro");

    var video = document.getElementById("video");
        var video_noturno = document.getElementById("video_noturno");

        video_noturno.classList.add("nao_ativo");
                video_noturno.classList.remove("ativo");

                var tema_noturno = document.getElementById("tema_noturno")
var tema_claro = document.getElementById("tema_claro")

                tema_noturno.classList.remove("nao_ativo");
tema_noturno.classList.add("ativo");

 tema_claro.classList.add("nao_ativo");
tema_claro.classList.remove("ativo");


quadro.classList.remove("quadro_login_noturno");
quadro.classList.add("quadro_login")
}