const formArvore = document.getElementById("formArvore");
const submitButton = formArvore.querySelector("button[type='submit']");

formArvore.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Desabilita o botão e muda o texto para dar feedback ao usuário
    submitButton.disabled = true;
    submitButton.textContent = "Cadastrando...";

    const nome = document.getElementById("nome").value;
    const descricao = document.getElementById("descricao").value;
    const imagem = document.getElementById("imagem").value;
    const qrcode = document.getElementById("qrcode").value;

    try {
        // Envia os dados para a coleção "arvores" no Firestore
        await firebase.firestore().collection("arvores").add({
            nome,
            descricao,
            imagem,
            qrcode,
            createdAt: firebase.firestore.FieldValue.serverTimestamp() // Adiciona data de criação
        });

        alert("Árvore cadastrada com sucesso!");
        formArvore.reset(); // Limpa o formulário

    } catch (error) {
        console.error("Erro ao cadastrar árvore: ", error);
        alert("Ocorreu um erro ao cadastrar. Verifique o console para mais detalhes.");

    } finally {
        // Reabilita o botão, independentemente se deu certo ou errado
        submitButton.disabled = false;
        submitButton.textContent = "Cadastrar";
    }
});