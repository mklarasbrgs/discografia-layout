// Musicians Management
let musicos = getFromStorage('musicos');

// Form submission
document.getElementById('musico-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const musico = {
        id: generateId(),
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        genero: document.getElementById('genero').value,
        endereco: {
            rua: document.getElementById('rua').value,
            numero: document.getElementById('numero').value,
            cidade: document.getElementById('cidade').value,
            estado: document.getElementById('estado').value,
            cep: document.getElementById('cep').value,
            pais: document.getElementById('pais').value
        },
        instrumentos: document.getElementById('instrumentos').value,
        biografia: document.getElementById('biografia').value,
        dataCadastro: new Date().toLocaleDateString('pt-BR')
    };
    
    musicos.push(musico);
    saveToStorage('musicos', musicos);
    renderMusicos();
    toggleForm();
    
    // Show success message
    showNotification('Músico cadastrado com sucesso!', 'success');
});

// Render musicians list
function renderMusicos(musicosToRender = musicos) {
    const container = document.getElementById('musicos-list');
    
    if (musicosToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>Nenhum músico encontrado</h3>
                <p>${musicos.length === 0 ? 'Clique em "Cadastrar Músico" para adicionar o primeiro.' : 'Tente ajustar os filtros de busca.'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = musicosToRender.map(musico => `
        <div class="card">
            <div class="card-header">
                <div>
                    <h3 class="card-title">${musico.nome}</h3>
                    <p class="card-subtitle">${musico.genero}</p>
                </div>
            </div>
            
            <div class="card-content">
                <p><strong>Email:</strong> ${musico.email}</p>
                <p><strong>Telefone:</strong> ${formatPhone(musico.telefone)}</p>
                
                <div class="address-display">
                    <h4><i class="fas fa-map-marker-alt"></i> Endereço</h4>
                    <div class="address-text">
                        ${musico.endereco.rua}, ${musico.endereco.numero}<br>
                        ${musico.endereco.cidade} - ${musico.endereco.estado}<br>
                        CEP: ${formatCEP(musico.endereco.cep)}<br>
                        ${musico.endereco.pais}
                    </div>
                </div>
                
                ${musico.instrumentos ? `
                    <div class="instruments-display">
                        <h4><i class="fas fa-guitar"></i> Instrumentos</h4>
                        <div class="instruments-tags">
                            ${musico.instrumentos.split(',').map(inst => 
                                `<span class="instrument-tag">${inst.trim()}</span>`
                            ).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${musico.biografia ? `
                    <p><strong>Biografia:</strong> ${musico.biografia}</p>
                ` : ''}
                
                <p><small>Cadastrado em: ${musico.dataCadastro}</small></p>
            </div>
            
            <div class="card-actions">
                <button class="card-action edit" onclick="editMusico('${musico.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="card-action delete" onclick="deleteMusico('${musico.id}')" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Filter musicians
function filtrarMusicos(query) {
    const filtered = musicos.filter(musico => 
        musico.nome.toLowerCase().includes(query.toLowerCase()) ||
        musico.email.toLowerCase().includes(query.toLowerCase()) ||
        musico.genero.toLowerCase().includes(query.toLowerCase()) ||
        (musico.instrumentos && musico.instrumentos.toLowerCase().includes(query.toLowerCase()))
    );
    renderMusicos(filtered);
}

// Delete musician
function deleteMusico(id) {
    if (confirm('Tem certeza que deseja excluir este músico?')) {
        musicos = musicos.filter(musico => musico.id !== id);
        saveToStorage('musicos', musicos);
        renderMusicos();
        showNotification('Músico excluído com sucesso!', 'success');
    }
}

// Edit musician (simplified - just shows current data)
function editMusico(id) {
    const musico = musicos.find(m => m.id === id);
    if (musico) {
        // Fill form with current data
        document.getElementById('nome').value = musico.nome;
        document.getElementById('email').value = musico.email;
        document.getElementById('telefone').value = musico.telefone;
        document.getElementById('genero').value = musico.genero;
        document.getElementById('rua').value = musico.endereco.rua;
        document.getElementById('numero').value = musico.endereco.numero;
        document.getElementById('cidade').value = musico.endereco.cidade;
        document.getElementById('estado').value = musico.endereco.estado;
        document.getElementById('cep').value = musico.endereco.cep;
        document.getElementById('pais').value = musico.endereco.pais;
        document.getElementById('instrumentos').value = musico.instrumentos;
        document.getElementById('biografia').value = musico.biografia;
        
        // Remove the musician from array (will be re-added when form is submitted)
        musicos = musicos.filter(m => m.id !== id);
        saveToStorage('musicos', musicos);
        
        toggleForm();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Simple notification - could be enhanced with a proper notification system
    alert(message);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderMusicos();
});