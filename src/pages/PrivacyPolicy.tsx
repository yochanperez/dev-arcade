import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at top, #0f172a 0%, #090d16 75%)',
        color: '#e2e8f0',
        padding: '1.5rem 1rem 3rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div style={{ width: '100%', maxWidth: '720px' }}>
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '1rem',
            marginBottom: '1.75rem',
            borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
          }}
        >
          <Link
            to="/"
            style={{
              color: '#38bdf8',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.9rem',
              padding: '0.45rem 0.9rem',
              borderRadius: '999px',
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
            }}
          >
            ← Volver a Dev Arcade
          </Link>
          <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
            Última actualización: Noviembre 2026
          </span>
        </header>

        <main
          style={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            borderRadius: '18px',
            padding: '1.75rem',
            lineHeight: 1.7,
          }}
        >
          <h1
            style={{
              fontSize: '1.65rem',
              color: '#f8fafc',
              marginBottom: '0.5rem',
            }}
          >
            Política de Privacidad — Dev Arcade
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Aplicación web progresiva (PWA) y aplicación para Android desarrollada por Eduardo Pérez (EYPI).
          </p>

          <section style={{ marginBottom: '1.35rem' }}>
            <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', marginBottom: '0.4rem' }}>
              1. Información que recopilamos
            </h2>
            <p>
              <strong>Dev Arcade no recopila, solicita ni almacena datos personales</strong> de los usuarios.
              No exigimos creación de cuentas, inicio de sesión, correo electrónico, número de teléfono ni
              acceso a ubicación, cámara, micrófono o contactos del dispositivo.
            </p>
          </section>

          <section style={{ marginBottom: '1.35rem' }}>
            <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', marginBottom: '0.4rem' }}>
              2. Almacenamiento local en el dispositivo (localStorage)
            </h2>
            <p>
              Para ofrecer una mejor experiencia de juego, la aplicación guarda exclusivamente en el
              almacenamiento local del navegador o dispositivo (<code>localStorage</code>) datos técnicos
              no identificables como:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', color: '#cbd5e1' }}>
              <li>Puntajes máximos y récords personales en <em>Neon Snake</em> y <em>Gem Crush</em>.</li>
              <li>Estadísticas locales de partidas y rachas en <em>Wordle Clásico</em>.</li>
              <li>Preferencias de sonido dentro de los minijuegos.</li>
            </ul>
            <p style={{ marginTop: '0.5rem' }}>
              Esta información nunca se envía a servidores externos y puedes borrarla en cualquier momento
              limpiando los datos de la aplicación o del navegador.
            </p>
          </section>

          <section style={{ marginBottom: '1.35rem' }}>
            <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', marginBottom: '0.4rem' }}>
              3. Servicios de terceros y analítica
            </h2>
            <p>
              La versión actual de Dev Arcade no comparte información con terceros ni utiliza rastreadores
              publicitarios externos. Si en futuras actualizaciones se incorporan redes de anuncios
              certificadas (como Google AdSense o Google AdMob), esta política será actualizada previamente
              cumpliendo con las políticas de Google Play.
            </p>
          </section>

          <section style={{ marginBottom: '1.35rem' }}>
            <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', marginBottom: '0.4rem' }}>
              4. Privacidad de menores
            </h2>
            <p>
              Dev Arcade ofrece minijuegos casuales aptos para todo público y no recopila intencionalmente
              información personal de menores de edad.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', marginBottom: '0.4rem' }}>
              5. Contacto
            </h2>
            <p>
              Si tienes dudas o consultas sobre esta Política de Privacidad, puedes escribir directamente al
              desarrollador a:{' '}
              <a
                href="mailto:yochanperez@gmail.com"
                style={{ color: '#38bdf8', textDecoration: 'underline' }}
              >
                yochanperez@gmail.com
              </a>
              .
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
