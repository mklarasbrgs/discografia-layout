// Songs Management
let musicas = getFromStorage('musicas');

// Form submission
document.getElementById('musica-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const musica = {
        id: generateId(),
        titulo: document.getElementById('titulo').value,
        artista: document.getElementById('artista').value,
        duracao: document.getElementById('duracao').value,
        genero: document.getElementById('genero').value,
        album: document.getElementById('album').value,
        ano: parseInt(document.getElementById('ano').value) || null,
        dataCadastro: new Date().toLocaleDateString('pt-BR')
    };
    
    musicas.push(musica);
    saveToStorage('musicas', musicas);
    renderMusicas();
    toggleForm();
    
    showNotification('Música cadastrada com sucesso!', 'success');
});

// Render songs list
function renderMusicas(musicasToRender = musicas) {
    const container = document.getElementById('musicas-list');
    
    if (musicasToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-music"></i>
                <h3>Nenhuma música encontrada</h3>
                <p>${musicas.length === 0 ? 'Clique em "Cadastrar Música" para adicionar a primeira.' : 'Tente ajustar os filtros de busca.'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = musicasToRender.map(musica => `
        <div class="card">
            <div class="card-header">
                <div>
                    <h3 class="card-title">${musica.titulo}</h3>
                    <p class="card-subtitle">${musica.artista}</p>
                </div>
            </div>
            
            <div class="card-content">
                <p><strong>Duração:</strong> ${musica.duracao}</p>
                <p><strong>Gênero:</strong> ${musica.genero}</p>
                ${musica.album ? `<p><strong>Álbum:</strong> ${musica.album}</p>` : ''}
                ${musica.ano ? `<p><strong>Ano:</strong> ${musica.ano}</p>` : ''}
                <p><small>Cadastrado em: ${musica.dataCadastro}</small></p>
            </div>
            
            <div class="card-actions">
                <button class="card-action edit" onclick="editMusica('${musica.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="card-action delete" onclick="deleteMusica('${musica.id}')" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Filter songs
function filtrarMusicas(query) {
    const filtered = musicas.filter(musica => 
        musica.titulo.toLowerCase().includes(query.toLowerCase()) ||
        musica.artista.toLowerCase().includes(query.toLowerCase()) ||
        musica.genero.toLowerCase().includes(query.toLowerCase()) ||
        (musica.album && musica.album.toLowerCase().includes(query.toLowerCase()))
    );
    renderMusicas(filtered);
}

// Delete song
function deleteMusica(id) {
    if (confirm('Tem certeza que deseja excluir esta música?')) {
        musicas = musicas.filter(musica => musica.id !== id);
        saveToStorage('musicas', musicas);
        renderMusicas();
        showNotification('Música excluída com sucesso!', 'success');
    }
}

// Edit song
function editMusica(id) {
    const musica = musicas.find(m => m.id === id);
    if (musica) {
        document.getElementById('titulo').value = musica.titulo;
        document.getElementById('artista').value = musica.artista;
        document.getElementById('duracao').value = musica.duracao;
        document.getElementById('genero').value = musica.genero;
        document.getElementById('album').value = musica.album || '';
        document.getElementById('ano').value = musica.ano || '';
        
        musicas = musicas.filter(m => m.id !== id);
        saveToStorage('musicas', musicas);
        
        toggleForm();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    alert(message);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderMusicas();
});