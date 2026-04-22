import { useState, useEffect } from "react";

// ============================================================
// CONFIGURAÇÃO — edite aqui
// ============================================================
const WHATSAPP_NUMBER = "5566999248283"; // DDI + DDD + número (sem espaços ou símbolos)
const WHATSAPP_MESSAGE = "Olá! Gostaria de solicitar um orçamento para suporte técnico.";
// ============================================================

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    // Aparece após 1.5s
    const showTimer = setTimeout(() => setVisible(true), 1500);
    // Pulsa a cada 8s para chamar atenção
    const pulseInterval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 1000);
    }, 8000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(pulseInterval);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes wpp-slide-in {
          from { opacity: 0; transform: translateY(20px) scale(0.8); }
          to   { opacity: 1; transform: translateY(0)   scale(1);   }
        }
        @keyframes wpp-pulse {
          0%   { box-shadow: 0 0 0 0   rgba(37,211,102,0.5); }
          70%  { box-shadow: 0 0 0 16px rgba(37,211,102,0);   }
          100% { box-shadow: 0 0 0 0   rgba(37,211,102,0);   }
        }
        .wpp-btn {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #25D366;
          color: #fff;
          text-decoration: none;
          font-family: 'Segoe UI', sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 20px 12px 14px;
          border-radius: 50px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.18);
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          animation: wpp-slide-in 0.4s ease forwards;
        }
        .wpp-btn:hover {
          background: #20b858;
          transform: translateY(-2px);
          box-shadow: 0 6px 24px rgba(0,0,0,0.22);
        }
        .wpp-btn:active {
          transform: scale(0.97);
        }
        .wpp-btn.pulse {
          animation: wpp-pulse 1s ease-out;
        }
        .wpp-icon {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
        }
        @media (max-width: 480px) {
          .wpp-btn span { display: none; }
          .wpp-btn { padding: 14px; border-radius: 50%; }
          .wpp-icon { width: 30px; height: 30px; }
        }
      `}</style>

      {visible && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`wpp-btn${pulse ? " pulse" : ""}`}
          aria-label="Falar pelo WhatsApp"
        >
          {/* Ícone oficial do WhatsApp em SVG */}
          <svg className="wpp-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="16" fill="#25D366" />
            <path
              d="M22.5 9.5A9 9 0 0 0 7.07 20.07L6 26l6.09-1.6A9 9 0 1 0 22.5 9.5z"
              fill="#fff"
            />
            <path
              d="M20.52 18.36c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.14-1.14-.42-2.17-1.34a8.1 8.1 0 0 1-1.5-1.87c-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.13-.61-1.47-.84-2.01-.22-.53-.44-.46-.61-.47H12.2c-.18 0-.47.07-.71.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.1 2.81.13.18 1.9 2.9 4.6 4.07.64.28 1.14.44 1.53.56.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.15-1.28-.07-.11-.25-.18-.52-.31z"
              fill="#25D366"
            />
          </svg>
          <span>Fale pelo WhatsApp</span>
        </a>
      )}
    </>
  );
}
