document.addEventListener('DOMContentLoaded', function() {
    // Adiciona evento de clique aos botões personalizados
    const customButtons = document.querySelectorAll('.btn-custom');
    
    customButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Botão clicado: ' + this.textContent.trim());
        });
    });
    
    // Adiciona classe ativa ao link do header quando clicado
    const headerLinks = document.querySelectorAll('.header-link');
    
    headerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            headerLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});