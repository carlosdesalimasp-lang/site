// ==========================================
// 🕐 1 — RELÓGIO E DATA ATUAL DINÂMICOS
// ==========================================
function atualizarRelogio() {
    const agora = new Date();
    
    // Formatar data: dia da semana, dia/mês/ano
    const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const diaSemana = diasSemana[agora.getDay()];
    const data = `${diaSemana} — ${agora.getDate()}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()}`;
    
    // Formatar hora: horas:minutos:segundos
    const horas = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');
    const hora = `${horas}:${minutos}:${segundos}`;
    
    // Atualizar na página
    const elementoData = document.getElementById('data-atual');
    const elementoHora = document.getElementById('hora-atual');
    
    if (elementoData) elementoData.textContent = data;
    if (elementoHora) elementoHora.textContent = hora;
}

// Atualizar a cada 1 segundo
setInterval(atualizarRelogio, 1000);
atualizarRelogio(); // Chamar na primeira vez


// ==========================================
// 👋 2 — MENSAGEM DE BOAS-VINDAS PERSONALIZADA
// ==========================================
function obterSaudacao() {
    const hora = new Date().getHours();
    if (hora >= 5 && hora < 12) return 'Bom dia! ☀️';
    if (hora >= 12 && hora < 18) return 'Boa tarde! 🌤️';
    return 'Boa noite! 🌙';
}

function exibirSaudacao() {
    const saudacaoEl = document.getElementById('saudacao');
    if (saudacaoEl) saudacaoEl.textContent = obterSaudacao();
}

exibirSaudacao();


// ==========================================
// 🔘 3 — BOTÃO QUE MUDA TEXTO AO CLICAR
// ==========================================
let estadoBotao = false;

function alternarTexto() {
    const botao = document.getElementById('botao-interativo');
    if (!botao) return;
    
    estadoBotao = !estadoBotao;
    botao.textContent = estadoBotao ? '✅ Clicou! Legal, né?' : '👆 Clique em mim!';
    botao.style.backgroundColor = estadoBotao ? '#27ae60' : '#3498db';
}
