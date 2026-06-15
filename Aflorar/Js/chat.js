const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");

const API_KEY = "AQ.Ab8RN6KmQq2edFOJzuqkoN7f8kZZ-95_0hR0CxAae4PWXH3XNg"; // Substitua pelo valor real da sua chave de API;
const URL_API = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

// Instrução do sistema para moldar a personalidade da Flora
const INSTRUCAO_SISTEMA = `
Você é a Flora, a assistente virtual da plataforma Aflorar. 
Seu objetivo é ser uma IA acolhedora, empática e focada em bem-estar emocional e saúde mental.
Dê respostas breves, reconfortantes e use uma linguagem amigável.
Importante: Você não substitui um psicólogo ou médico. Se o usuário demonstrar uma crise grave, sugira procurar ajuda profissional de forma gentil.
`;

async function enviarMensagem() {
  const texto = input.value.trim();

  if (texto === "") return;

  // 1. Renderiza a mensagem do usuário na tela

  const userMsg = document.createElement("div");
  userMsg.classList.add("message", "user");
  userMsg.innerHTML = `<p>${texto}</p>`;
  chatBox.appendChild(userMsg);

  // Limpa o campo de texto e rola o chat para baixo
  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Desativa o input e botão enquanto a IA pensa
  input.disabled = true;
  sendBtn.disabled = true;

  // 2. Cria o balão de "Digitando..." da Flora
  const botMsgLoading = document.createElement("div");
  botMsgLoading.classList.add("message", "bot");
  botMsgLoading.innerHTML = `<span class="avatar">🤖</span><p><em>Digitando...</em></p>`;
  chatBox.appendChild(botMsgLoading);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    // 3. Faz a chamada para a API do Gemini
    const response = await fetch(URL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: INSTRUCAO_SISTEMA }],
        },
        contents: [
          {
            parts: [{ text: texto }],
          },
        ],
      }),
    });

    const data = await response.json();

    // Remove o texto de "Digitando..."
    chatBox.removeChild(botMsgLoading);

    // 4. Exibe a resposta real da IA
    if (data.candidates && data.candidates[0].content.parts[0].text) {
      const respostaIA = data.candidates[0].content.parts[0].text;

      const botMsg = document.createElement("div");
      botMsg.classList.add("message", "bot");
      botMsg.innerHTML = `<span class="avatar">🤖</span><p>${respostaIA}</p>`;
      chatBox.appendChild(botMsg);
    } else {
      throw new Error("Resposta inválida da API");
    }
  } catch (error) {
    console.error("Erro ao chamar a IA:", error);
    // Remove o loading em caso de erro
    if (chatBox.contains(botMsgLoading)) chatBox.removeChild(botMsgLoading);

    // Exibe mensagem de erro amigável
    const erroMsg = document.createElement("div");
    erroMsg.classList.add("message", "bot");
    erroMsg.innerHTML = `<span class="avatar">🤖</span><p>Desculpe, tive um probleminha técnico para processar isso. Pode tentar de novo?</p>`;
    chatBox.appendChild(erroMsg);
  } finally {
    // Reativa os campos para a próxima mensagem
    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

// Clique no botão
sendBtn.addEventListener("click", enviarMensagem);

// Enter para enviar
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    enviarMensagem();
  }
});
