const db = firebase.firestore();
const arvoresContainer = document.getElementById("arvoresContainer");

// Função para carregar as árvores do Firebase
async function carregarArvores() {
    // Limpa a área para evitar duplicatas
    arvoresContainer.innerHTML = '';

    try {
        const snapshot = await db.collection("arvores").orderBy("createdAt", "desc").get();

        if (snapshot.empty) {
            arvoresContainer.innerHTML = "<p>Nenhuma árvore foi cadastrada ainda. Volte em breve!</p>";
            return;
        }

        snapshot.forEach(doc => {
            const arvore = doc.data();
            const card = document.createElement("div");
            card.className = "arvore-card";

            // ESTRUTURA ATUALIZADA PARA FUNCIONAR COM O NOVO CSS
            card.innerHTML = `
                <img src="${arvore.imagem}" alt="Foto da árvore ${arvore.nome}">
                <div class="card-content">
                    <h3>${arvore.nome}</h3>
                    <p>${arvore.descricao}</p>
                    <a href="${arvore.qrcode}" target="_blank" rel="noopener noreferrer">Ver QR Code</a>
                </div>
            `;
            arvoresContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Erro ao carregar árvores: ", error);
        arvoresContainer.innerHTML = "<p style='color: red;'>Falha ao carregar as informações. Verifique sua conexão ou tente novamente mais tarde.</p>";
    }
}

// Chamar a função quando a página carregar
window.onload = carregarArvores;