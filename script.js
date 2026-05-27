function abrirWhatsapp(mensagem) {
    const numero = '5527988381971';
    const mensagemCodificada = encodeURIComponent(mensagem);
    const url = `https://wa.me/${numero}?text=${mensagemCodificada}`;
    window.open(url, '_blank');
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});