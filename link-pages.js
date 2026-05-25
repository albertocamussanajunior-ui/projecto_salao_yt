const fs = require('fs');
const path = require('path');

const files = [
    'index.html',
    'loja.html',
    'produto.html',
    'agendamento.html',
    'checkout.html',
    'perfil.html'
];

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (!fs.existsSync(filePath)) {
        console.log(`File not found: ${file}`);
        return;
    }

    let content = fs.readFileSync(filePath, 'utf8');

    // Add ID to Services section in index.html if we find it
    if (file === 'index.html') {
        content = content.replace(
            '<section class="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">',
            '<section id="servicos" class="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">'
        );
    }

    // 1. Link logo / title to index.html
    // Replace Mercy Beauty text wrapping in header to link to index.html
    content = content.replace(
        /<div class="flex items-center gap-8">\s*<span class="font-headline-md text-headline-md text-on-surface tracking-tight">Mercy Beauty<\/span>/g,
        '<div class="flex items-center gap-8"><a href="index.html" class="font-headline-md text-headline-md text-on-surface tracking-tight hover:opacity-80 transition-opacity">Mercy Beauty</a>'
    );
    content = content.replace(
        /<span class="font-headline-md text-headline-md text-on-surface tracking-tight">Mercy Beauty<\/span>/g,
        '<a href="index.html" class="font-headline-md text-headline-md text-on-surface tracking-tight hover:opacity-80 transition-opacity">Mercy Beauty</a>'
    );
    content = content.replace(
        /<div class="font-headline-md text-headline-md text-on-surface tracking-tight">Mercy Beauty<\/div>/g,
        '<div class="font-headline-md text-headline-md text-on-surface tracking-tight"><a href="index.html" class="hover:opacity-80">Mercy Beauty</a></div>'
    );
    content = content.replace(
        /href="#">Mercy Beauty<\/a>/g,
        'href="index.html">Mercy Beauty</a>'
    );

    // 2. Link Navigation Menu Items
    // "Loja" or "Shop" -> loja.html
    content = content.replace(/href="#"(.*?)>Loja<\/a>/gi, 'href="loja.html"$1>Loja</a>');
    content = content.replace(/href="#"(.*?)>Shop<\/a>/gi, 'href="loja.html"$1>Shop</a>');
    // In footer or specific links
    content = content.replace(/href="#"(.*?)>Loja<\/a>/gi, 'href="loja.html"$1>Loja</a>');
    content = content.replace(/href="#"(.*?)>Shop<\/a>/gi, 'href="loja.html"$1>Shop</a>');
    
    // "Serviços" or "Services" or "Serviwos" -> index.html#servicos
    content = content.replace(/href="#"(.*?)>Serviços<\/a>/gi, 'href="index.html#servicos"$1>Serviços</a>');
    content = content.replace(/href="#"(.*?)>Services<\/a>/gi, 'href="index.html#servicos"$1>Services</a>');
    content = content.replace(/href="#"(.*?)>Serviwos<\/a>/gi, 'href="index.html#servicos"$1>Serviços</a>');

    // "Início" or "Inscio" -> index.html
    content = content.replace(/href="#"(.*?)>Inscio<\/a>/gi, 'href="index.html"$1>Início</a>');
    content = content.replace(/href="#"(.*?)>Início<\/a>/gi, 'href="index.html"$1>Início</a>');
    content = content.replace(/href="#"(.*?)>Home<\/a>/gi, 'href="index.html"$1>Home</a>');

    // 3. Header Icons Navigation
    // shopping_bag -> checkout.html
    content = content.replace(
        /<span class="material-symbols-outlined text-on-surface cursor-pointer hover:opacity-80 transition-opacity">shopping_bag<\/span>/g,
        '<span class="material-symbols-outlined text-on-surface cursor-pointer hover:opacity-80 transition-opacity" onclick="location.href=\'checkout.html\'">shopping_bag</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined text-on-surface-variant cursor-pointer">shopping_bag<\/span>/g,
        '<span class="material-symbols-outlined text-on-surface-variant cursor-pointer" onclick="location.href=\'checkout.html\'">shopping_bag</span>'
    );
    content = content.replace(
        /data-icon="shopping_bag">shopping_bag<\/button>/g,
        'data-icon="shopping_bag" onclick="location.href=\'checkout.html\'">shopping_bag</button>'
    );
    content = content.replace(
        /<button class="p-2 hover:opacity-80 transition-opacity"><span class="material-symbols-outlined text-on-surface-variant">shopping_bag<\/span><\/button>/g,
        '<button class="p-2 hover:opacity-80 transition-opacity" onclick="location.href=\'checkout.html\'"><span class="material-symbols-outlined text-on-surface-variant">shopping_bag</span></button>'
    );
    content = content.replace(
        /<button class="material-symbols-outlined text-primary text-2xl hover:opacity-80 transition-opacity">shopping_bag<\/button>/g,
        '<button class="material-symbols-outlined text-primary text-2xl hover:opacity-80 transition-opacity" onclick="location.href=\'checkout.html\'">shopping_bag</button>'
    );

    // person -> perfil.html
    content = content.replace(
        /<span class="material-symbols-outlined text-on-surface cursor-pointer hover:opacity-80 transition-opacity">person<\/span>/g,
        '<span class="material-symbols-outlined text-on-surface cursor-pointer hover:opacity-80 transition-opacity" onclick="location.href=\'perfil.html\'">person</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined text-on-surface-variant cursor-pointer">person<\/span>/g,
        '<span class="material-symbols-outlined text-on-surface-variant cursor-pointer" onclick="location.href=\'perfil.html\'">person</span>'
    );
    content = content.replace(
        /data-icon="person">person<\/button>/g,
        'data-icon="person" onclick="location.href=\'perfil.html\'">person</button>'
    );
    content = content.replace(
        /<button class="p-2 hover:opacity-80 transition-opacity"><span class="material-symbols-outlined text-on-surface-variant">person<\/span><\/button>/g,
        '<button class="p-2 hover:opacity-80 transition-opacity" onclick="location.href=\'perfil.html\'"><span class="material-symbols-outlined text-on-surface-variant">person</span></button>'
    );
    content = content.replace(
        /<button class="material-symbols-outlined text-primary text-2xl border-b-2 border-primary pb-1 font-bold">person<\/button>/g,
        '<button class="material-symbols-outlined text-primary text-2xl border-b-2 border-primary pb-1 font-bold" onclick="location.href=\'perfil.html\'">person</button>'
    );

    // 4. Booking Buttons -> agendamento.html
    // Buttons with text "Agende Agora", "Book Now", "Agende seu Horário", "Book Appointment", etc.
    content = content.replace(
        />Agende Agora<\/button>/g,
        ' onclick="location.href=\'agendamento.html\'">Agende Agora</button>'
    );
    content = content.replace(
        />Book Now<\/button>/g,
        ' onclick="location.href=\'agendamento.html\'">Book Now</button>'
    );
    content = content.replace(
        />Agende seu Horário<\/button>/g,
        ' onclick="location.href=\'agendamento.html\'">Agende seu Horário</button>'
    );
    content = content.replace(
        />Book Appointment<\/button>/g,
        ' onclick="location.href=\'agendamento.html\'">Book Appointment</button>'
    );
    content = content.replace(
        />Confirmar Agendamento <span class="material-symbols-outlined/g,
        ' onclick="location.href=\'checkout.html\'">Confirmar Agendamento <span class="material-symbols-outlined'
    );
    // Specifically on checkout page or product list page
    if (file === 'agendamento.html') {
        // Link the "Confirmar Agendamento" button to checkout.html
        content = content.replace(
            /Confirmar Agendamento <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward<\/span>/g,
            'Confirmar Agendamento <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>'
        );
        content = content.replace(
            /<button class="w-full mt-10 bg-on-surface text-background py-4 rounded-xl font-label-md uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 group">/g,
            '<button onclick="location.href=\'checkout.html\'" class="w-full mt-10 bg-on-surface text-background py-4 rounded-xl font-label-md uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 group">'
        );
    }

    // 5. Product Click Action -> produto.html
    // On index.html and loja.html, clicking on product cards should go to product details
    if (file === 'index.html') {
        content = content.replace(
            /class="bg-surface p-4 rounded-xl card-shadow transition-transform duration-300 hover:-translate-y-2"/g,
            'class="bg-surface p-4 rounded-xl card-shadow transition-transform duration-300 hover:-translate-y-2 cursor-pointer" onclick="location.href=\'produto.html\'"'
        );
    }
    if (file === 'loja.html') {
        content = content.replace(
            /class="group cursor-pointer"/g,
            'class="group cursor-pointer" onclick="location.href=\'produto.html\'"'
        );
    }

    // 6. Mobile Bottom Nav linking
    content = content.replace(
        /<span class="material-symbols-outlined">home<\/span>\s*<span class="font-label-md text-\[10px\]">Início<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'index.html\'">home</span><span class="font-label-md text-[10px]">Início</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined">storefront<\/span>\s*<span class="font-label-md text-\[10px\]">Loja<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'loja.html\'">storefront</span><span class="font-label-md text-[10px]">Loja</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined">spa<\/span>\s*<span class="font-label-md text-\[10px\]">Serviços<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'index.html#servicos\'">spa</span><span class="font-label-md text-[10px]">Serviços</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined">person<\/span>\s*<span class="font-label-md text-\[10px\]">Conta<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'perfil.html\'">person</span><span class="font-label-md text-[10px]">Conta</span>'
    );

    // In English layouts:
    content = content.replace(
        /data-icon="home">home<\/span>\s*<span class="font-label-md text-label-md">Home<\/span>/g,
        'data-icon="home">home</span><span class="font-label-md text-label-md" onclick="location.href=\'index.html\'">Home</span>'
    );
    content = content.replace(
        /data-icon="storefront">storefront<\/span>\s*<span class="font-label-md text-label-md">Shop<\/span>/g,
        'data-icon="storefront">storefront</span><span class="font-label-md text-label-md" onclick="location.href=\'loja.html\'">Shop</span>'
    );
    content = content.replace(
        /data-icon="spa">spa<\/span>\s*<span class="font-label-md text-label-md">Services<\/span>/g,
        'data-icon="spa">spa</span><span class="font-label-md text-label-md" onclick="location.href=\'index.html#servicos\'">Services</span>'
    );
    content = content.replace(
        /data-icon="person">person<\/span>\s*<span class="font-label-md text-label-md">Account<\/span>/g,
        'data-icon="person">person</span><span class="font-label-md text-label-md" onclick="location.href=\'perfil.html\'">Account</span>'
    );

    // Mobile nav in checkout
    content = content.replace(
        /<span class="material-symbols-outlined">home<\/span>\s*<span class="font-label-md text-\[10px\]">Início<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'index.html\'">home</span><span class="font-label-md text-[10px]">Início</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined">storefront<\/span>\s*<span class="font-label-md text-\[10px\]">Loja<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'loja.html\'">storefront</span><span class="font-label-md text-[10px]">Loja</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined">spa<\/span>\s*<span class="font-label-md text-\[10px\]">Serviços<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'index.html#servicos\'">spa</span><span class="font-label-md text-[10px]">Serviços</span>'
    );
    content = content.replace(
        /<span class="material-symbols-outlined">shopping_bag<\/span>\s*<span class="font-label-md text-\[10px\]">Carrinho<\/span>/g,
        '<span class="material-symbols-outlined" onclick="location.href=\'checkout.html\'">shopping_bag</span><span class="font-label-md text-[10px]">Carrinho</span>'
    );

    // 7. Fix common typos / translation glitches
    // Portuguese files (index, agendamento, checkout)
    content = content.replace(/Inscio/g, 'Início');
    content = content.replace(/Serviwos/g, 'Serviços');
    content = content.replace(/Servisos/g, 'Serviços');
    content = content.replace(/stica/g, 'ética');
    content = content.replace(/suo /g, 'são ');
    content = content.replace(/suo\b/g, 'são');
    content = content.replace(/ats /g, 'até ');
    content = content.replace(/Avaliasues/g, 'Avaliações');
    content = content.replace(/Avaliassões/g, 'Avaliações');
    content = content.replace(/hidratasso/g, 'hidratação');
    content = content.replace(/Hidratasso/g, 'Hidratação');
    content = content.replace(/histsria/g, 'história');
    content = content.replace(/confiansa/g, 'confiança');
    content = content.replace(/stico/g, 'ético');
    content = content.replace(/exclusivas suo/g, 'exclusivas são');
    content = content.replace(/suavidade inigualsvel/g, 'suavidade inigualável');
    content = content.replace(/iniciando/g, 'iniciando');
    content = content.replace(/durabilidade inigualsvel/g, 'durabilidade inigualável');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Processed and linked: ${file}`);
});
