// ═══════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    // Navigation entre pages
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const pageTitle = document.getElementById('page-title');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Retirer active de tous
            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Ajouter active au cliqué
            this.classList.add('active');
            
            // Afficher la page correspondante
            const pageName = this.getAttribute('data-page');
            const targetPage = document.getElementById(pageName);
            
            if (targetPage) {
                targetPage.classList.add('active');
                
                // Mettre à jour le titre
                const titles = {
                    'dashboard': 'Tableau de bord',
                    'saisie': 'Nouveau cas',
                    'carte': 'Cartographie',
                    'rapports': 'Rapports',
                    'alertes': 'Alertes'
                };
                pageTitle.textContent = titles[pageName] || 'Tableau de bord';
            }
        });
    });
});

// ═══════════════════════════════════════════════════════════
// SIDEBAR TOGGLE
// ═══════════════════════════════════════════════════════════

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('collapsed');
}

// ═══════════════════════════════════════════════════════════
// FORMULAIRE DE SAISIE
// ═══════════════════════════════════════════════════════════

const caseForm = document.getElementById('caseForm');
if (caseForm) {
    caseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Afficher notification de succès
        showToast('Cas enregistré avec succès !');
        
        // Réinitialiser le formulaire
        this.reset();
        
        // Retourner au dashboard après 2 secondes
        setTimeout(() => {
            document.querySelector('[data-page="dashboard"]').click();
        }, 2000);
    });
}

// ═══════════════════════════════════════════════════════════
// NOTIFICATIONS TOAST
// ═══════════════════════════════════════════════════════════

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ═══════════════════════════════════════════════════════════
// BOUTON DÉCONNEXION
// ═══════════════════════════════════════════════════════════

const logoutBtn = document.querySelector('.logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
            showToast('Déconnexion réussie');
            setTimeout(() => {
                // Ici vous pouvez rediriger vers une page de login
                alert('Redirection vers la page de connexion...');
            }, 1500);
        }
    });
}

// ═══════════════════════════════════════════════════════════
// BOUTONS DÉTAILS ALERTES
// ═══════════════════════════════════════════════════════════

const detailButtons = document.querySelectorAll('.btn-details');
detailButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        showToast('Détails de l\'alerte affichés');
    });
});

// ═══════════════════════════════════════════════════════════
// ANIMATION AU CHARGEMENT
// ═══════════════════════════════════════════════════════════

window.addEventListener('load', function() {
    // Animer les cartes de statistiques
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

// ═══════════════════════════════════════════════════════════
// RESPONSIVE - Fermer sidebar sur mobile lors du clic
// ═══════════════════════════════════════════════════════════

if (window.innerWidth <= 768) {
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const sidebar = document.getElementById('sidebar');
            if (!sidebar.classList.contains('collapsed')) {
                sidebar.classList.add('collapsed');
            }
        });
    });
}
