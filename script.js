// Etqan Elite Work Perfection Co - 2026 Interactive Script

let elements = {};

document.addEventListener('DOMContentLoaded', () => {
    // Check saved theme
    const savedTheme = localStorage.getItem('etqan_theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        const icon = document.getElementById('dark-mode-icon');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    // Initialize 3D Parallax Tilt Effect
    init3DTilt();

    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`فشل في تحميل ملف JSON: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            elements = {
                company: data.company || 'شركة نخبة إتقان الأعمال',
                companyEn: data.companyEn || 'Elite Work Perfection Co.',
                tagline: data.tagline || 'Integrated Solutions',
                phone1: data.phone1 || '+966564450900',
                phone2: data.phone2 || '+966503625129',
                email: data.email || 'info@Elitewp.sa',
                website: data.website || 'www.elitewp.sa',
                addressAr: data.addressAr || 'جدة - حي الروضة - شارع صاري - المملكة العربية السعودية',
                addressEn: data.addressEn || 'Sari Street, Al Rawdah District, Jeddah, Saudi Arabia',
                statusBadge: data.statusBadge || 'شركة موثقة',
                phone1Label: data.phone1Label || 'الواتساب / الرقم الأول',
                phone2Label: data.phone2Label || 'الواتساب / الرقم الثاني',
                emailLabel: data.emailLabel || 'البريد الإلكتروني',
                websiteLabel: data.websiteLabel || 'الموقع الإلكتروني',
                addressLabel: data.addressLabel || 'العنوان الرئيسي',
                vcardBtnText: data.vcardBtnText || 'حفظ جهة الاتصال (vCard)',
                footer: data.footer || 'Elite Work Perfection Co. © 2026'
            };

            // Update Header & Labels
            updateTextContent('company', elements.company);
            updateTextContent('company-en', elements.companyEn);
            updateTextContent('company-tagline', elements.tagline);
            updateTextContent('footer-text', elements.footer);
            updateTextContent('status-text', elements.statusBadge);
            updateTextContent('label-phone1', elements.phone1Label);
            updateTextContent('label-phone2', elements.phone2Label);
            updateTextContent('label-email', elements.emailLabel);
            updateTextContent('label-website', elements.websiteLabel);
            updateTextContent('label-address', elements.addressLabel);
            updateTextContent('vcard-btn-text', elements.vcardBtnText);

            // Clean Phone Numbers
            const cleanPhone1 = elements.phone1.replace(/[^\d+]/g, '');
            const cleanPhone2 = elements.phone2.replace(/[^\d+]/g, '');

            // Format Website URL to ensure external navigation (prepend https:// if missing)
            const rawWeb = elements.website || '';
            const webHref = /^https?:\/\//i.test(rawWeb) ? rawWeb : `https://${rawWeb}`;

            // Quick Action Buttons (3 Buttons: WhatsApp, Email, Website)
            const quickWhatsappEl = document.getElementById('quick-whatsapp');
            if (quickWhatsappEl) quickWhatsappEl.href = `https://wa.me/${cleanPhone1}`;

            const quickEmailEl = document.getElementById('quick-email');
            if (quickEmailEl) quickEmailEl.href = `mailto:${elements.email}`;

            const quickWebsiteEl = document.getElementById('quick-website');
            if (quickWebsiteEl) quickWebsiteEl.href = webHref;

            // Long Detail Cards (Phone 1 & Phone 2 Both Open WhatsApp)
            const phone1El = document.getElementById('phone1');
            if (phone1El) {
                phone1El.href = `https://wa.me/${cleanPhone1}`;
                phone1El.textContent = elements.phone1;
            }

            const phone2El = document.getElementById('phone2');
            if (phone2El) {
                phone2El.href = `https://wa.me/${cleanPhone2}`;
                phone2El.textContent = elements.phone2;
            }

            // Email Card
            const emailEl = document.getElementById('email');
            if (emailEl) {
                emailEl.href = `mailto:${elements.email}`;
                emailEl.textContent = elements.email;
            }

            // Website Card
            const websiteEl = document.getElementById('website');
            if (websiteEl) {
                websiteEl.href = webHref;
                websiteEl.textContent = elements.website;
            }

            // Address
            updateTextContent('address-ar', elements.addressAr);
            updateTextContent('address-en', elements.addressEn);
        })
        .catch(error => {
            console.error('خطأ في تحميل البيانات:', error);
            showToast('خطأ في تحميل بيانات data.json', 'fa-exclamation-triangle');
        });
});

// Helper function to update text safely
function updateTextContent(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

// 3D Parallax Tilt Effect
function init3DTilt() {
    const card = document.getElementById('card');
    const container = document.querySelector('.container');

    if (!card || !container) return;

    container.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;

        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;

        const rotateX = (-mouseY / (rect.height / 2)) * 2; // Smooth tilt matching SpeedX
        const rotateY = (mouseX / (rect.width / 2)) * 2;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

// Save vCard Functionality
window.downloadVCard = function () {
    const vCardData = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `ORG:${elements.company || 'شركة نخبة إتقان الأعمال'}`,
        `FN:${elements.companyEn || 'Elite Work Perfection Co.'}`,
        `TITLE:شركة نخبة إتقان الأعمال`,
        elements.email ? `EMAIL;TYPE=PREF,INTERNET:${elements.email}` : '',
        elements.phone1 ? `TEL;TYPE=CELL,VOICE:${elements.phone1}` : '',
        elements.phone2 ? `TEL;TYPE=WORK,VOICE:${elements.phone2}` : '',
        elements.website ? `URL:${elements.website}` : '',
        `ADR;TYPE=WORK:;;${elements.addressEn};Jeddah;;;Saudi Arabia`,
        'END:VCARD'
    ].filter(line => line).join('\r\n');

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Etqan-Elite-Work-Perfection.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('تم تحميل كارت شركة إتقان (vCard) بنجاح!', 'fa-address-card');
};

// Theme Toggle
window.toggleDarkMode = function () {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');

    localStorage.setItem('etqan_theme', isLight ? 'light' : 'dark');

    const icon = document.getElementById('dark-mode-icon');
    if (icon) {
        if (isLight) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
};

// Copy Text Helper with Toast Feedback
window.copyText = function (type) {
    let textToCopy = '';
    let label = '';

    switch (type) {
        case 'phone1':
            textToCopy = elements.phone1 || '';
            label = 'رقم الهاتف الأول';
            break;
        case 'phone2':
            textToCopy = elements.phone2 || '';
            label = 'رقم الهاتف الثاني';
            break;
        case 'email':
            textToCopy = elements.email || '';
            label = 'البريد الإلكتروني';
            break;
        case 'website':
            textToCopy = elements.website || '';
            label = 'رابط الموقع';
            break;
        case 'address':
            textToCopy = `${elements.addressAr} - ${elements.addressEn}`;
            label = 'العنوان الكامل';
            break;
        default:
            textToCopy = '';
    }

    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            showToast(`تم نسخ ${label} بنجاح!`, 'fa-check');
        })
        .catch(err => {
            console.error('فشل النسخ: ', err);
            showToast('تعذر النسخ تلقائياً', 'fa-times');
        });
};

// Share Card
window.shareCard = function () {
    if (navigator.share) {
        navigator.share({
            title: elements.company || 'شركة نخبة إتقان الأعمال',
            text: `${elements.companyEn}`,
            url: window.location.href
        }).catch(err => console.log('Share canceled'));
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('تم نسخ رابط الكارت للحافظة!', 'fa-link');
        });
    }
};

// QR Code Modal Handlers
window.openQRModal = function () {
    const modal = document.getElementById('qr-modal');
    const qrImg = document.getElementById('qr-image');

    const currentUrl = window.location.href;
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}`;

    if (modal) modal.classList.add('active');
};

window.closeQRModal = function (e) {
    if (e.target.id === 'qr-modal') {
        const modal = document.getElementById('qr-modal');
        if (modal) modal.classList.remove('active');
    }
};

window.closeQRModalDirect = function () {
    const modal = document.getElementById('qr-modal');
    if (modal) modal.classList.remove('active');
};

// Toast Notifications System
function showToast(message, iconClass = 'fa-check-circle') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${iconClass}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        if (toast && toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3000);
}
