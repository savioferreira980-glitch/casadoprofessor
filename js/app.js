// Configuração da API
const API_URL = window.location.origin + '/api';

// Elementos do DOM
const cadastroForm = document.getElementById('cadastro-form');
const messageDiv = document.getElementById('message');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoading = document.getElementById('btn-loading');
const refreshBtn = document.getElementById('refresh-btn');
const usuariosContainer = document.getElementById('usuarios-container');
const usuariosList = document.getElementById('usuarios-list');
const usuariosCount = document.getElementById('usuarios-count');
const usuariosLoading = document.getElementById('usuarios-loading');
const usuariosEmpty = document.getElementById('usuarios-empty');
const statusBadge = document.getElementById('connection-status');
const statusText = document.getElementById('status-text');

// Verificar conexão com banco ao carregar
document.addEventListener('DOMContentLoaded', () => {
    checkDatabaseConnection();
    loadUsuarios();
});

// Verificar conexão com banco de dados
async function checkDatabaseConnection() {
    try {
        const response = await fetch(`${API_URL}/health`);
        const data = await response.json();

        if (data.success) {
            statusBadge.classList.add('connected');
            statusText.textContent = 'Conectado ao banco de dados';
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        statusBadge.classList.add('error');
        statusText.textContent = 'Erro na conexão com banco';
        console.error('Erro ao verificar conexão:', error);
    }
}

// Mostrar mensagem
function showMessage(text, type = 'success') {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';

    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Formatar data
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Cadastrar usuário
cadastroForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Desabilitar botão
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    // Coletar dados do formulário
    const formData = {
        nome: document.getElementById('nome').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefone: document.getElementById('telefone').value.trim(),
        mensagem: document.getElementById('mensagem').value.trim()
    };

    try {
        const response = await fetch(`${API_URL}/usuarios`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Usuário cadastrado com sucesso!', 'success');
            cadastroForm.reset();
            loadUsuarios(); // Recarregar lista
        } else {
            showMessage(data.error || 'Erro ao cadastrar usuário', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('Erro ao conectar com o servidor', 'error');
    } finally {
        // Reabilitar botão
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

// Carregar lista de usuários
async function loadUsuarios() {
    usuariosLoading.style.display = 'block';
    usuariosContainer.style.display = 'none';
    usuariosEmpty.style.display = 'none';

    try {
        const response = await fetch(`${API_URL}/usuarios`);
        const data = await response.json();

        if (data.success && data.data.length > 0) {
            displayUsuarios(data.data);
            usuariosCount.textContent = `${data.count} usuário${data.count !== 1 ? 's' : ''} cadastrado${data.count !== 1 ? 's' : ''}`;
            usuariosContainer.style.display = 'block';
        } else {
            usuariosEmpty.style.display = 'block';
        }
    } catch (error) {
        console.error('Erro ao carregar usuários:', error);
        showMessage('Erro ao carregar lista de usuários', 'error');
    } finally {
        usuariosLoading.style.display = 'none';
    }
}

// Exibir usuários na tela
function displayUsuarios(usuarios) {
    usuariosList.innerHTML = '';

    usuarios.forEach(usuario => {
        const usuarioDiv = document.createElement('div');
        usuarioDiv.className = 'usuario-item';
        usuarioDiv.innerHTML = `
            <div class="usuario-header">
                <div class="usuario-info">
                    <h3>${escapeHtml(usuario.nome)}</h3>
                    <p><strong>Email:</strong> ${escapeHtml(usuario.email)}</p>
                    ${usuario.telefone ? `<p><strong>Telefone:</strong> ${escapeHtml(usuario.telefone)}</p>` : ''}
                </div>
                <div class="usuario-actions">
                    <button class="btn btn-danger" onclick="deleteUsuario(${usuario.id})">Deletar</button>
                </div>
            </div>
            ${usuario.mensagem ? `
                <div class="usuario-message">
                    <strong>Mensagem:</strong><br>
                    ${escapeHtml(usuario.mensagem)}
                </div>
            ` : ''}
            <div class="usuario-date">
                Cadastrado em: ${formatDate(usuario.data_cadastro)}
            </div>
        `;
        usuariosList.appendChild(usuarioDiv);
    });
}

// Deletar usuário
async function deleteUsuario(id) {
    if (!confirm('Tem certeza que deseja deletar este usuário?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/usuarios/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Usuário deletado com sucesso!', 'success');
            loadUsuarios();
        } else {
            showMessage(data.error || 'Erro ao deletar usuário', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('Erro ao conectar com o servidor', 'error');
    }
}

// Botão de atualizar
refreshBtn.addEventListener('click', () => {
    loadUsuarios();
});

// Função para escapar HTML e prevenir XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Auto-refresh a cada 30 segundos
setInterval(() => {
    loadUsuarios();
}, 30000);
