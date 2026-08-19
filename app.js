const API_URL = 'http://localhost:3001/api';
let USUARIO_LOGADO_ID = 1;

// --- ELEMENTOS DO DOM ---
const modalAtividade = document.getElementById('atividade-modal');
const btnNovaAtividade = document.getElementById('btn-nova-atividade');
const btnFecharAtividade = document.getElementById('btn-fechar-atividade');
const btnSalvarAtividade = document.getElementById('btn-salvar-atividade');
const listaAtividades = document.getElementById('lista-atividades');

const loginModal = document.getElementById('login-modal');
const btnOpenLogin = document.getElementById('btn-open-login');
const btnFecharLogin = document.getElementById('btn-fechar-login');
const btnCancelarLogin = document.getElementById('btn-cancelar-login');
const btnLogar = document.getElementById('btn-logar');
const emailLoginInput = document.getElementById('email-login');

const userNameElement = document.getElementById('user-name');
const fotoPerfil = document.getElementById('foto-perfil');
const totalAtividadesElement = document.getElementById('total-atividades');
const totalCaloriasElement = document.getElementById('total-calorias');

// --- CONTROLE DE MODAIS ---
const alternarModal = (modal) => modal.classList.toggle('oculto');

if (btnNovaAtividade) btnNovaAtividade.onclick = () => alternarModal(modalAtividade);
if (btnFecharAtividade) btnFecharAtividade.onclick = () => alternarModal(modalAtividade);

if (btnOpenLogin) btnOpenLogin.onclick = () => {
    if (btnOpenLogin.textContent === 'Logout') {
        userNameElement.textContent = 'SAEPSaúde';
        fotoPerfil.src = 'https://ui-avatars.com/api/?name=SA&background=000&color=fff&size=150';
        btnOpenLogin.textContent = 'Login';
        return;
    }
    alternarModal(loginModal);
};

if (btnFecharLogin) btnFecharLogin.onclick = () => alternarModal(loginModal);
if (btnCancelarLogin) btnCancelarLogin.onclick = () => alternarModal(loginModal);

// --- LOGIN ---
if (btnLogar) {
    btnLogar.onclick = () => {
        const email = emailLoginInput.value.trim();
        if (!email) return alert('Digite um e-mail válido.');

        const nomeUsuario = email.split('@')[0];
        const nomeFormatado = nomeUsuario.charAt(0).toUpperCase() + nomeUsuario.slice(1);

        userNameElement.textContent = `Usuário_${nomeFormatado}`;
        fotoPerfil.src = `https://ui-avatars.com/api/?name=${nomeFormatado}&background=random&color=fff&size=150`;
        btnOpenLogin.textContent = 'Logout';

        emailLoginInput.value = '';
        document.getElementById('senha-login').value = '';
        alternarModal(loginModal);
        carregarAtividades();
    };
}

// --- CARREGAR FEED DE ATIVIDADES ---
async function carregarAtividades() {
    try {
        const response = await fetch(`${API_URL}/atividades`);
        const atividades = await response.json();

        if (!listaAtividades) return;
        listaAtividades.innerHTML = '';

        let caloriasTotais = 0;

        atividades.forEach(atividade => {
            listaAtividades.innerHTML += criarCardAtividade(atividade);
            caloriasTotais += (atividade.calorias || 0);
        });

        if (totalAtividadesElement) totalAtividadesElement.textContent = atividades.length;
        if (totalCaloriasElement) totalCaloriasElement.textContent = caloriasTotais;

    } catch (error) {
        console.error('Erro ao carregar o feed:', error);
    }
}

// --- MONTAGEM DO CARD DE ATIVIDADE COM COMENTÁRIOS ---
function criarCardAtividade(atividade) {
    const jaCurtiu = atividade.Curtidas && atividade.Curtidas.some(c => c.usuario_id === USUARIO_LOGADO_ID);
    const iconeCoracao = jaCurtiu ? '❤️' : '🤍';
    const totalCurtidas = atividade.Curtidas ? atividade.Curtidas.length : 0;
    const totalComentarios = atividade.Comentarios ? atividade.Comentarios.length : 0;

    const dataObj = new Date(atividade.createdAt);
    const dataFormatada = dataObj.toLocaleDateString('pt-BR');
    const horaFormatada = dataObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const nomeDoAutor = atividade.Usuario ? atividade.Usuario.nome : 'Usuário';
    const avatarPost = `https://ui-avatars.com/api/?name=${nomeDoAutor}&background=random&color=fff&size=80`;

    // Lista de Comentários
    let comentariosHTML = '';
    if (atividade.Comentarios && atividade.Comentarios.length > 0) {
        comentariosHTML = atividade.Comentarios.map(c => `
            <div class="comentario-item">
                <strong>${c.Usuario ? c.Usuario.nome : 'Usuário'}:</strong> ${c.texto}
            </div>
        `).join('');
    }

    return `
        <div class="card-atividade" id="atividade-${atividade.id}">
            <img src="${avatarPost}" alt="Avatar" class="card-avatar">
            
            <div class="card-info">
                <div class="card-linha-top">
                    <strong class="nome-user">${nomeDoAutor}</strong>
                    <span class="tipo-atividade">${atividade.tipo}</span>
                    <span class="data-hora">${horaFormatada} - ${dataFormatada}</span>
                </div>
                
                <div class="card-linha-bottom">
                    <div class="dados-atividade">
                        <div class="dado-item">
                            <span>${atividade.distancia >= 1000 ? (atividade.distancia / 1000) + ' km' : atividade.distancia + ' m'}</span>
                            <small>Distância</small>
                        </div>
                        <div class="dado-item">
                            <span>${atividade.duracao} min</span>
                            <small>Duração</small>
                        </div>
                        <div class="dado-item">
                            <span>${atividade.calorias}</span>
                            <small>Calorias</small>
                        </div>
                    </div>
                    
                    <div class="acoes-card">
                        <button class="btn-icon" onclick="curtirAtividade(${atividade.id}, this)">
                            ${iconeCoracao} <span>${totalCurtidas}</span>
                        </button>
                        <button class="btn-icon">
                            💬 <span>${totalComentarios}</span>
                        </button>
                    </div>
                </div>

                <!-- Seção de Comentários -->
                <div class="card-comentarios">
                    <div class="lista-comentarios">
                        ${comentariosHTML}
                    </div>
                    <div class="form-comentario">
                        <input type="text" id="input-comentario-${atividade.id}" placeholder="Escreva um comentário...">
                        <button onclick="adicionarComentario(${atividade.id})">Enviar</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// --- SALVAR NOVA ATIVIDADE ---
if (btnSalvarAtividade) {
    btnSalvarAtividade.onclick = async () => {
        const tipo = document.getElementById('tipo-atividade').value;
        const distancia = parseFloat(document.getElementById('distancia-atividade').value);
        const duracao = parseInt(document.getElementById('duracao-atividade').value);
        const calorias = parseInt(document.getElementById('calorias-atividade').value);

        if (isNaN(distancia) || isNaN(duracao) || isNaN(calorias)) {
            alert('Por favor, preencha todos os campos numéricos corretamente.');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/atividades`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tipo,
                    distancia,
                    duracao,
                    calorias,
                    usuario_id: USUARIO_LOGADO_ID
                })
            });

            const data = await response.json();

            if (response.ok) {
                document.getElementById('distancia-atividade').value = '';
                document.getElementById('duracao-atividade').value = '';
                document.getElementById('calorias-atividade').value = '';
                alternarModal(modalAtividade);
                carregarAtividades();
            } else {
                alert(data.message || 'Erro ao salvar atividade no servidor.');
            }
        } catch (error) {
            console.error('Erro ao salvar atividade:', error);
            alert('Erro de conexão com o servidor. Verifique se o backend está ligado.');
        }
    };
}

// --- CURTIR ATIVIDADE ---
async function curtirAtividade(id, botaoElemento) {
    try {
        const response = await fetch(`${API_URL}/atividades/${id}/curtir`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario_id: USUARIO_LOGADO_ID })
        });

        const data = await response.json();

        if (response.ok) {
            carregarAtividades();
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error('Erro ao curtir:', error);
    }
}

// --- ENVIAR COMENTÁRIO ---
async function adicionarComentario(atividadeId) {
    const input = document.getElementById(`input-comentario-${atividadeId}`);
    const texto = input.value.trim();

    if (!texto) {
        alert('Digite uma mensagem antes de enviar.');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/atividades/${atividadeId}/comentarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                texto,
                usuario_id: USUARIO_LOGADO_ID
            })
        });

        if (response.ok) {
            input.value = '';
            carregarAtividades();
        } else {
            const data = await response.json();
            alert(data.message || 'Erro ao adicionar comentário.');
        }
    } catch (error) {
        console.error('Erro ao comentar:', error);
        alert('Erro ao conectar ao servidor.');
    }
}

document.addEventListener('DOMContentLoaded', carregarAtividades);
