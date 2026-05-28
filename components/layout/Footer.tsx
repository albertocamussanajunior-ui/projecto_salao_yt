import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full py-section-gap px-margin-mobile md:px-margin-desktop flex flex-col items-center text-center space-y-8 bg-surface-container-low border-t border-outline-variant/30">
      <Link
        href="/"
        className="font-headline-md text-headline-md text-on-surface hover:opacity-80 transition-opacity"
      >
        Mercy Beauty
      </Link>
      <div className="flex flex-wrap justify-center gap-8">
        <a
          className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md"
          href="#"
        >
          Política de Privacidade
        </a>
        <a
          className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md"
          href="#"
        >
          Termos de Serviço
        </a>
        <a
          className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md"
          href="#"
        >
          Fale Conosco
        </a>
      </div>
      <div className="flex gap-6">
        <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-70">
          public
        </span>
        <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-70">
          alternate_email
        </span>
        <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-70">
          share
        </span>
      </div>
      <p className="text-on-surface-variant/60 font-body-md text-body-md">
        © 2024 Mercy Beauty. Todos os direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
