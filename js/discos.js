// Albums Management
let discos = getFromStorage('discos');

// Form submission
document.getElementById('disco-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const disco = {
        id: generateId(),
        titulo: document.getElementById('titulo').value,
        artista: document.getElementById('artista').value,
        ano: parseInt(document.getElementById('ano').value),
        genero: document.getElementById('genero').value,
        faixas: parseInt(document.getElementById('faixas').value),
        dataCadastro: new Date().toLocaleDateString('pt-BR')
    };
    
    discos.push(disco);
    saveToStorage('discos', discos);
    renderDiscos();
    toggleForm();
    
    showNotification('Disco cadastrado com sucesso!', 'success');
});

// Render albums list
function renderDiscos(discosToRender = discos) {
    const container = document.getElementById('discos-list');
    
    if (discosToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-compact-disc"></i>
                <h3>Nenhum disco encontrado</h3>
                <p>${discos.length === 0 ? 'Clique em "Cadastrar Disco" para adicionar o primeiro.' : 'Tente ajustar os filtros de busca.'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = discosToRender.map(disco => `
        <div class="card">
            <div class="card-header">
                <div>
                    <h3 class="card-title">${disco.titulo}</h3>
                    <p class="card-subtitle">${disco.artista}</p>
                </div>
            </div>
            
            <div class="card-content">
                <p><strong>Ano:</strong> ${disco.ano}</p>
                <p><strong>Gênero:</strong> ${disco.genero}</p>
                <p><strong>Faixas:</strong> ${disco.faixas}</p>
                ${disco.gravadora ? `<p><strong>Gravadora:</strong> ${disco.gravadora}</p>` : ''}
                <p><small>Cadastrado em: ${disco.dataCadastro}</small></p>
            </div>
            
            <div class="card-actions">
                <button class="card-action edit" onclick="editDisco('${disco.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="card-action delete" onclick="deleteDisco('${disco.id}')" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Filter albums
function filtrarDiscos(query) {
    const filtered = discos.filter(disco => 
        disco.titulo.toLowerCase().includes(query.toLowerCase()) ||
        disco.artista.toLowerCase().includes(query.toLowerCase()) ||
        disco.genero.toLowerCase().includes(query.toLowerCase()) ||
        (disco.gravadora && disco.gravadora.toLowerCase().includes(query.toLowerCase()))
    );
    renderDiscos(filtered);
}

// Delete album
function deleteDisco(id) {
    if (confirm('Tem certeza que deseja excluir este disco?')) {
        discos = discos.filter(disco => disco.id !== id);
        saveToStorage('discos', discos);
        renderDiscos();
        showNotification('Disco excluído com sucesso!', 'success');
    }
}

// Edit album
function editDisco(id) {
    const disco = discos.find(d => d.id === id);
    if (disco) {
        document.getElementById('titulo').value = disco.titulo;
        document.getElementById('artista').value = disco.artista;
        document.getElementById('ano').value = disco.ano;
        document.getElementById('genero').value = disco.genero;
        document.getElementById('faixas').value = disco.faixas;
        
        discos = discos.filter(d => d.id !== id);
        saveToStorage('discos', discos);
        
        toggleForm();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    alert(message);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderDiscos();
});