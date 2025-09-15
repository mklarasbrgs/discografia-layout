// Instruments Management
let instrumentos = getFromStorage('instrumentos');

// Form submission
document.getElementById('instrumento-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const instrumento = {
        id: generateId(),
        nome: document.getElementById('nome').value,
        tipo: document.getElementById('tipo').value,
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        ano: parseInt(document.getElementById('ano').value) || null,
        condicao: document.getElementById('condicao').value,
        dataCadastro: new Date().toLocaleDateString('pt-BR')
    };
    
    instrumentos.push(instrumento);
    saveToStorage('instrumentos', instrumentos);
    renderInstrumentos();
    toggleForm();
    
    showNotification('Instrumento cadastrado com sucesso!', 'success');
});

// Render instruments list
function renderInstrumentos(instrumentosToRender = instrumentos) {
    const container = document.getElementById('instrumentos-list');
    
    if (instrumentosToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-guitar"></i>
                <h3>Nenhum instrumento encontrado</h3>
                <p>${instrumentos.length === 0 ? 'Clique em "Cadastrar Instrumento" para adicionar o primeiro.' : 'Tente ajustar os filtros de busca.'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = instrumentosToRender.map(instrumento => `
        <div class="card">
            <div class="card-header">
                <div>
                    <h3 class="card-title">${instrumento.nome}</h3>
                    <p class="card-subtitle">${instrumento.tipo}</p>
                </div>
            </div>
            
            <div class="card-content">
                <p><strong>Marca:</strong> ${instrumento.marca}</p>
                ${instrumento.modelo ? `<p><strong>Modelo:</strong> ${instrumento.modelo}</p>` : ''}
                ${instrumento.ano ? `<p><strong>Ano:</strong> ${instrumento.ano}</p>` : ''}
                <p><strong>Condição:</strong> <span class="condition-badge ${instrumento.condicao.toLowerCase().replace(/ /g, '-')}">${instrumento.condicao}</span></p>
                ${instrumento.valor ? `<p><strong>Valor:</strong> ${formatCurrency(instrumento.valor)}</p>` : ''}
                <p><small>Cadastrado em: ${instrumento.dataCadastro}</small></p>
            </div>
            
            <div class="card-actions">
                <button class="card-action edit" onclick="editInstrumento('${instrumento.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="card-action delete" onclick="deleteInstrumento('${instrumento.id}')" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Filter instruments
function filtrarInstrumentos(query) {
    const filtered = instrumentos.filter(instrumento => 
        instrumento.nome.toLowerCase().includes(query.toLowerCase()) ||
        instrumento.tipo.toLowerCase().includes(query.toLowerCase()) ||
        instrumento.marca.toLowerCase().includes(query.toLowerCase()) ||
        (instrumento.modelo && instrumento.modelo.toLowerCase().includes(query.toLowerCase())) ||
        instrumento.condicao.toLowerCase().includes(query.toLowerCase())
    );
    renderInstrumentos(filtered);
}

// Delete instrument
function deleteInstrumento(id) {
    if (confirm('Tem certeza que deseja excluir este instrumento?')) {
        instrumentos = instrumentos.filter(instrumento => instrumento.id !== id);
        saveToStorage('instrumentos', instrumentos);
        renderInstrumentos();
        showNotification('Instrumento excluído com sucesso!', 'success');
    }
}

// Edit instrument
function editInstrumento(id) {
    const instrumento = instrumentos.find(i => i.id === id);
    if (instrumento) {
        document.getElementById('nome').value = instrumento.nome;
        document.getElementById('tipo').value = instrumento.tipo;
        document.getElementById('marca').value = instrumento.marca;
        document.getElementById('modelo').value = instrumento.modelo || '';
        document.getElementById('ano').value = instrumento.ano || '';
        document.getElementById('condicao').value = instrumento.condicao;
        
        instrumentos = instrumentos.filter(i => i.id !== id);
        saveToStorage('instrumentos', instrumentos);
        
        toggleForm();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    alert(message);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderInstrumentos();
    
    // Add condition badge styles
    const style = document.createElement('style');
    style.textContent = `
        .condition-badge {
            padding: 0.25rem 0.5rem;
            border-radius: 0.75rem;
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .condition-badge.novo {
            background: #dcfce7;
            color: #166534;
        }
        .condition-badge.excelente {
            background: #dbeafe;
            color: #1e40af;
        }
        .condition-badge.bom {
            background: #fef3c7;
            color: #92400e;
        }
        .condition-badge.regular {
            background: #fed7aa;
            color: #c2410c;
        }
        .condition-badge.precisa-de-reparo {
            background: #fecaca;
            color: #dc2626;
        }
    `;
    document.head.appendChild(style);
});