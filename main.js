$(document).ready(function() {
    $('#cep').mask('00000-000');

    $('#btn-buscar-cep').click(function() {
        const cep = $('#cep').val();
        const endpoint = `https://viacep.com.br/ws/${cep}/json/`;
        const botao = $(this);
        $(botao).find('i').addClass('d-none');
        $(botao).find('span').removeClass('d-none');

        // $.ajax(endpoint)
        //     .done(function(resposta) {
        //         if (resposta.erro) {
        //             alert("CEP não encontrado. Verifique e tente novamente.");
        //             return;
        //         }
        //         const endereco = `${resposta.logradouro}, ${resposta.bairro} - ${resposta.localidade} - ${resposta.uf}`;
        //         $('#endereco').val(endereco);
        //         setTimeout(function() {
        //             $(botao).find('i').removeClass('d-none');
        //             $(botao).find('span').addClass('d-none');
        //         }, 2000);
        //     })
        //     .fail(function() {
        //         alert("Ocorreu um erro ao buscar o endereço, tente novamente mais tarde.");
        //     });

        fetch(endpoint)
            .then(function(resposta) {
                return resposta.json();
            })
            .then(function(json) {
                if (json.erro) {
                    alert("CEP não encontrado. Verifique e tente novamente.");
                    return;
                }
                const endereco = `${json.logradouro}, ${json.bairro} - ${json.localidade} - ${json.uf}`;
                $('#endereco').val(endereco);
            })
            .catch(function(erro) {
                alert("Ocorreu um erro ao buscar o endereço, tente novamente mais tarde.");
            })
            .finally(function() {
                setTimeout(function() {
                    $(botao).find('i').removeClass('d-none');
                    $(botao).find('span').addClass('d-none');
                }, 2000);
            });
    });

    $('#formulario-pedido').submit(function(evento) {
        evento.preventDefault();

        try {
            if ($('#nome').val().length == 0) {
                throw new Error('Digite o nome');
            }
            alert("Pedido enviado com sucesso!");
        } catch(erro) {
            alert(erro.message);
        }
    });
});