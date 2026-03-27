const API_BASE = 'http://localhost:8080/api'; // URL da API

// Funções genéricas para carregar listas
async function loadEntities(endpoint, listId, displayFunc) {
    try {
        const response = await fetch(`${API_BASE}/${endpoint}`);
        if (!response.ok) throw new Error(`Erro: ${response.status}`);
        const data = await response.json();
        const list = document.getElementById(listId);
        list.innerHTML = '';
        data.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = displayFunc(item);
            li.innerHTML += `<div>
                <button class="btn btn-sm btn-warning" onclick="editEntity('${endpoint}', ${item.id})">Editar</button>
                <button class="btn btn-sm btn-danger" onclick="deleteEntity('${endpoint}', ${item.id})">Deletar</button>
            </div>`;
            list.appendChild(li);
        });
    } catch (error) {
        alert('Erro ao carregar: ' + error.message);
    }
}

// Funções específicas para cada entidade
function loadClientes() { loadEntities('clientes', 'clientes-list', item => `${item.nome} - ${item.email}`); }
function loadVeiculos() { loadEntities('veiculos', 'veiculos-list', item => `${item.marca} ${item.modelo} - ${item.placa}`); }
function loadServicos() { loadEntities('servicos', 'servicos-list', item => `${item.descricao} - R$ ${item.custo}`); }
function loadAgendamentos() { loadEntities('agendamentos', 'agendamentos-list', item => `Cliente: ${item.cliente?.nome || 'N/A'}, Veículo: ${item.veiculo?.marca || 'N/A'} ${item.veiculo?.modelo || 'N/A'}, Data: ${item.dataHora}, Status: ${item.status}`); }

// Deletar entidade
async function deleteEntity(endpoint, id) {
    if (confirm('Tem certeza que deseja deletar?')) {
        try {
            const response = await fetch(`${API_BASE}/${endpoint}/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error(`Erro: ${response.status}`);
            alert('Deletado com sucesso!');
            // Recarregar lista
            if (endpoint === 'clientes') loadClientes();
            else if (endpoint === 'veiculos') loadVeiculos();
            else if (endpoint === 'servicos') loadServicos();
            else loadAgendamentos();
        } catch (error) {
            alert('Erro ao deletar: ' + error.message);
        }
    }
}

// Mostrar formulário de criação/edição
function showCreateForm(endpoint) {
    const formContainer = document.getElementById('form-container');
    const formTitle = document.getElementById('form-title');
    const formFields = document.getElementById('form-fields');
    formTitle.textContent = `Criar ${endpoint.slice(0, -1)}`; // Remove 's' do plural
    formFields.innerHTML = getFormFields(endpoint);
    formContainer.style.display = 'block';
    document.getElementById('entity-form').onsubmit = (e) => handleSubmit(e, endpoint, null);
}

function editEntity(endpoint, id) {
    alert('Edição não implementada completamente; use Postman para editar. ID: ' + id);
    // Para edição, você pode buscar os dados e preencher o form (expanda se quiser)
}

// Campos do formulário por entidade
function getFormFields(endpoint) {
    if (endpoint === 'clientes') {
        return `
            <div class="mb-3"><label>Nome:</label><input type="text" class="form-control" name="nome" required></div>
            <div class="mb-3"><label>Email:</label><input type="email" class="form-control" name="email" required></div>
            <div class="mb-3"><label>Telefone:</label><input type="text" class="form-control" name="telefone"></div>
        `;
    } else if (endpoint === 'veiculos') {
        return `
            <div class="mb-3"><label>Marca:</label><input type="text" class="form-control" name="marca" required></div>
            <div class="mb-3"><label>Modelo:</label><input type="text" class="form-control" name="modelo" required></div>
            <div class="mb-3"><label>Placa:</label><input type="text" class="form-control" name="placa" required></div>
            <div class="mb-3"><label>ID do Cliente:</label><input type="number" class="form-control" name="donoId" required></div>
        `;
    } else if (endpoint === 'servicos') {
        return `
            <div class="mb-3"><label>Descrição:</label><input type="text" class="form-control" name="descricao" required></div>
            <div class="mb-3"><label>Custo:</label><input type="number" step="0.01" class="form-control" name="custo" required></div>
        `;
    } else if (endpoint === 'agendamentos') {
        return `
            <div class="mb-3"><label>ID do Cliente:</label><input type="number" class="form-control" name="clienteId" required></div>
            <div class="mb-3"><label>ID do Veículo:</label><input type="number" class="form-control" name="veiculoId" required></div>
            <div class="mb-3"><label>ID do Serviço:</label><input type="number" class="form-control" name="servicoId" required></div>
            <div class="mb-3"><label>Data/Hora:</label><input type="datetime-local" class="form-control" name="dataHora" required></div>
            <div class="mb-3"><label>Status:</label><input type="text" class="form-control" name="status" value="PENDENTE"></div>
        `;
    }
    return '';
}

// Submeter formulário (criar)
async function handleSubmit(e, endpoint, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    // Ajustes para relacionamentos
    if (endpoint === 'veiculos') data.dono = { id: data.donoId };
    else if (endpoint === 'agendamentos') {
        data.cliente = { id: data.clienteId };
        data.veiculo = { id: data.veiculoId };
        data.servico = { id: data.servicoId };
    }
    try {
        const method = id ? 'PUT' : 'POST';
        const url = id ? `${API_BASE}/${endpoint}/${id}` : `${API_BASE}/${endpoint}`;
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`Erro: ${response.status}`);
        alert('Salvo com sucesso!');
        hideForm();
        // Recarregar lista
        if (endpoint === 'clientes') loadClientes();
        else if (endpoint === 'veiculos') loadVeiculos();
        else if (endpoint === 'servicos') loadServicos();
        else loadAgendamentos();
    } catch (error) {
        alert('Erro ao salvar: ' + error.message);
    }
}

function hideForm() {
    document.getElementById('form-container').style.display = 'none';
}