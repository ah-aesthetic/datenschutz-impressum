'use client';

import React, { useState } from 'react';

export default function DatenschutzImpressum() {
  const [activeTab, setActiveTab] = useState('datenschutz');

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fdf6f0 0%, #fae8e0 50%, #f5dcd0 100%)',
      padding: '20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    card: {
      maxWidth: '900px',
      margin: '0 auto',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '24px',
      boxShadow: '0 20px 60px rgba(180, 130, 110, 0.15)',
      overflow: 'hidden',
    },
    header: {
      background: 'linear-gradient(135deg, #c9a087 0%, #b8927a 100%)',
      padding: '30px',
      textAlign: 'center',
      color: 'white',
    },
    title: {
      fontSize: '28px',
      fontWeight: '300',
      margin: '0 0 8px 0',
      letterSpacing: '2px',
    },
    subtitle: {
      fontSize: '14px',
      opacity: '0.9',
      fontWeight: '300',
      letterSpacing: '1px',
    },
    tabs: {
      display: 'flex',
      borderBottom: '1px solid #e8ddd5',
    },
    tab: {
      flex: 1,
      padding: '16px',
      textAlign: 'center',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      letterSpacing: '1px',
      transition: 'all 0.3s ease',
      border: 'none',
      background: 'transparent',
    },
    activeTab: {
      background: 'linear-gradient(135deg, #c9a087 0%, #b8927a 100%)',
      color: 'white',
    },
    inactiveTab: {
      background: '#faf7f5',
      color: '#8b7355',
    },
    content: {
      padding: '30px',
      maxHeight: '70vh',
      overflowY: 'auto',
    },
    section: {
      marginBottom: '28px',
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#b8927a',
      marginBottom: '12px',
      paddingBottom: '8px',
      borderBottom: '2px solid #f0e6de',
    },
    paragraph: {
      fontSize: '14px',
      lineHeight: '1.8',
      color: '#5a4a3a',
      marginBottom: '12px',
    },
    list: {
      paddingLeft: '20px',
      marginBottom: '12px',
    },
    listItem: {
      fontSize: '14px',
      lineHeight: '1.8',
      color: '#5a4a3a',
      marginBottom: '6px',
    },
    highlight: {
      background: 'linear-gradient(135deg, #fdf6f0 0%, #fae8e0 100%)',
      padding: '16px 20px',
      borderRadius: '12px',
      marginBottom: '16px',
      borderLeft: '4px solid #c9a087',
    },
    contactBox: {
      background: 'linear-gradient(135deg, #c9a087 0%, #b8927a 100%)',
      color: 'white',
      padding: '24px',
      borderRadius: '16px',
      marginBottom: '20px',
    },
    contactTitle: {
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '12px',
    },
    contactText: {
      fontSize: '14px',
      lineHeight: '1.8',
      opacity: '0.95',
    },
    serviceBox: {
      background: '#faf7f5',
      padding: '16px 20px',
      borderRadius: '12px',
      marginBottom: '12px',
    },
    serviceName: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#b8927a',
      marginBottom: '6px',
    },
    serviceDesc: {
      fontSize: '13px',
      color: '#6a5a4a',
      lineHeight: '1.6',
    },
    footer: {
      background: '#faf7f5',
      padding: '20px 30px',
      textAlign: 'center',
      borderTop: '1px solid #e8ddd5',
    },
    footerText: {
      fontSize: '12px',
      color: '#8b7355',
    },
    link: {
      color: '#b8927a',
    },
  };

  const Datenschutz = () => (
    <div style={styles.content}>
      <div style={styles.contactBox}>
        <div style={styles.contactTitle}>Verantwortliche Stelle</div>
        <div style={styles.contactText}>
          Anna Hryshchenko<br />
          Heimburgstraße 3<br />
          81243 München<br />
          E-Mail: annagri199527@gmail.com<br />
          Telefon: +49 171 2092608
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>1. Allgemeine Hinweise</div>
        <p style={styles.paragraph}>
          Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten 
          daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, BDSG, TMG). In dieser 
          Datenschutzerklärung informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung 
          im Rahmen unserer Website.
        </p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>2. Hosting & Technische Infrastruktur</div>
        
        <div style={styles.serviceBox}>
          <div style={styles.serviceName}>Vercel Inc.</div>
          <div style={styles.serviceDesc}>
            Unsere Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. 
            Beim Besuch unserer Website werden automatisch technische Zugriffsdaten (IP-Adresse, Browsertyp, 
            Betriebssystem, Zugriffszeit) erfasst. Dies ist für den Betrieb der Website technisch erforderlich.<br /><br />
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)<br />
            <strong>Datenschutz:</strong> <a href="https://vercel.com/legal/privacy-policy" style={styles.link}>vercel.com/legal/privacy-policy</a>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>3. Kontaktformular & E-Mail-Verarbeitung</div>
        
        <div style={styles.serviceBox}>
          <div style={styles.serviceName}>Formspree</div>
          <div style={styles.serviceDesc}>
            Für unser Kontaktformular nutzen wir Formspree (Formspree, Inc., USA). Wenn Sie uns über das 
            Kontaktformular kontaktieren, werden Ihre Angaben (Name, E-Mail, Nachricht) zur Bearbeitung 
            Ihrer Anfrage an Formspree übermittelt und dort verarbeitet.<br /><br />
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)<br />
            <strong>Datenschutz:</strong> <a href="https://formspree.io/legal/privacy-policy" style={styles.link}>formspree.io/legal/privacy-policy</a>
          </div>
        </div>

        <div style={styles.serviceBox}>
          <div style={styles.serviceName}>EmailJS</div>
          <div style={styles.serviceDesc}>
            Zur E-Mail-Benachrichtigung bei Formulareinreichungen nutzen wir EmailJS (EmailJS, USA). 
            Ihre Formulardaten werden über den EmailJS-Dienst an uns weitergeleitet.<br /><br />
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)<br />
            <strong>Datenschutz:</strong> <a href="https://www.emailjs.com/legal/privacy-policy" style={styles.link}>emailjs.com/legal/privacy-policy</a>
          </div>
        </div>

        <div style={styles.serviceBox}>
          <div style={styles.serviceName}>Google Mail (Gmail)</div>
          <div style={styles.serviceDesc}>
            Für die E-Mail-Kommunikation nutzen wir Google Mail (Google Ireland Limited, Gordon House, 
            Barrow Street, Dublin 4, Irland). Wenn Sie uns per E-Mail kontaktieren, werden Ihre Daten 
            auf den Servern von Google verarbeitet.<br /><br />
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)<br />
            <strong>Datenschutz:</strong> <a href="https://policies.google.com/privacy" style={styles.link}>policies.google.com/privacy</a>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>4. Medienverwaltung</div>
        
        <div style={styles.serviceBox}>
          <div style={styles.serviceName}>Cloudinary</div>
          <div style={styles.serviceDesc}>
            Für die Speicherung und Auslieferung von Bildern und Medien nutzen wir Cloudinary 
            (Cloudinary Ltd., 3400 Central Expressway, Suite 110, Santa Clara, CA 95051, USA). 
            Bei Abruf von Medien werden technische Zugriffsdaten an Cloudinary übermittelt.<br /><br />
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse)<br />
            <strong>Datenschutz:</strong> <a href="https://cloudinary.com/privacy" style={styles.link}>cloudinary.com/privacy</a>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>5. Datenübermittlung in Drittländer</div>
        <p style={styles.paragraph}>
          Einige der von uns genutzten Dienste haben ihren Sitz in den USA. Für die USA liegt ein 
          Angemessenheitsbeschluss der EU-Kommission vor (EU-US Data Privacy Framework). Die von uns 
          genutzten Anbieter sind unter dem Data Privacy Framework zertifiziert und/oder haben 
          Standardvertragsklauseln abgeschlossen, um ein angemessenes Datenschutzniveau zu gewährleisten.
        </p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>6. Ihre Rechte</div>
        <div style={styles.highlight}>
          <p style={{...styles.paragraph, marginBottom: '8px', fontWeight: '500'}}>Sie haben jederzeit das Recht auf:</p>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Auskunft</strong> über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
            <li style={styles.listItem}><strong>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO)</li>
            <li style={styles.listItem}><strong>Löschung</strong> Ihrer Daten (Art. 17 DSGVO)</li>
            <li style={styles.listItem}><strong>Einschränkung</strong> der Verarbeitung (Art. 18 DSGVO)</li>
            <li style={styles.listItem}><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
            <li style={styles.listItem}><strong>Widerspruch</strong> gegen die Verarbeitung (Art. 21 DSGVO)</li>
            <li style={styles.listItem}><strong>Widerruf</strong> erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO)</li>
          </ul>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>7. Beschwerderecht</div>
        <p style={styles.paragraph}>
          Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, wenn Sie 
          der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt.
        </p>
        <div style={styles.highlight}>
          <strong>Zuständige Aufsichtsbehörde:</strong><br />
          Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)<br />
          Promenade 18, 91522 Ansbach<br />
          <a href="https://www.lda.bayern.de" style={styles.link}>www.lda.bayern.de</a>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>8. Datensicherheit</div>
        <p style={styles.paragraph}>
          Unsere Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine 
          verschlüsselte Verbindung erkennen Sie am Schloss-Symbol in der Adresszeile Ihres Browsers.
        </p>
      </div>

      <div style={{...styles.paragraph, marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e8ddd5', fontSize: '13px', color: '#8b7355'}}>
        Stand: März 2026
      </div>
    </div>
  );

  const Impressum = () => (
    <div style={styles.content}>
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Angaben gemäß § 5 TMG</div>
        <div style={styles.contactBox}>
          <div style={styles.contactText}>
            <strong style={{fontSize: '18px'}}>Anna Hryshchenko</strong><br /><br />
            Heimburgstraße 3<br />
            81243 München<br />
            Deutschland
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Kontakt</div>
        <div style={styles.highlight}>
          <p style={styles.paragraph}>
            <strong>Telefon:</strong> +49 171 2092608<br />
            <strong>E-Mail:</strong> annagri199527@gmail.com
          </p>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Berufsbezeichnung & Berufsrechtliche Angaben</div>
        <div style={styles.highlight}>
          <p style={styles.paragraph}>
            <strong>Berufsbezeichnung:</strong> Ärztin<br />
            <strong>Approbation verliehen in:</strong> Deutschland<br /><br />
            <strong>Zuständige Kammer:</strong><br />
            Bayerische Landesärztekammer<br />
            Mühlbaurstraße 16<br />
            81677 München<br />
            <a href="https://www.blaek.de" style={styles.link}>www.blaek.de</a><br /><br />
            <strong>Berufsrechtliche Regelungen:</strong><br />
            • Berufsordnung für die Ärzte Bayerns<br />
            • Heilberufe-Kammergesetz (HKaG)<br />
            <em style={{fontSize: '12px'}}>(einsehbar unter <a href="https://www.blaek.de" style={styles.link}>www.blaek.de</a>)</em>
          </p>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</div>
        <div style={styles.highlight}>
          <p style={styles.paragraph}>
            Anna Hryshchenko<br />
            Heimburgstraße 3<br />
            81243 München
          </p>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>EU-Streitschlichtung</div>
        <p style={styles.paragraph}>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
          <a href="https://ec.europa.eu/consumers/odr/" style={styles.link}> https://ec.europa.eu/consumers/odr/</a>
        </p>
        <p style={styles.paragraph}>
          Unsere E-Mail-Adresse finden Sie oben im Impressum.
        </p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Verbraucherstreitbeilegung</div>
        <p style={styles.paragraph}>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Haftung für Inhalte</div>
        <p style={styles.paragraph}>
          Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten 
          nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als 
          Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde 
          Informationen zu überwachen. Bei Bekanntwerden von Rechtsverletzungen werden wir 
          derartige Inhalte umgehend entfernen.
        </p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Haftung für Links</div>
        <p style={styles.paragraph}>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen 
          Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. 
          Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
        </p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Urheberrecht</div>
        <p style={styles.paragraph}>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen 
          dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art 
          der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen 
          Zustimmung des jeweiligen Autors bzw. Erstellers.
        </p>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>RECHTLICHES</h1>
          <p style={styles.subtitle}>Datenschutz & Impressum</p>
        </div>
        
        <div style={styles.tabs}>
          <button
            style={{...styles.tab, ...(activeTab === 'datenschutz' ? styles.activeTab : styles.inactiveTab)}}
            onClick={() => setActiveTab('datenschutz')}
          >
            DATENSCHUTZ
          </button>
          <button
            style={{...styles.tab, ...(activeTab === 'impressum' ? styles.activeTab : styles.inactiveTab)}}
            onClick={() => setActiveTab('impressum')}
          >
            IMPRESSUM
          </button>
        </div>

        {activeTab === 'datenschutz' ? <Datenschutz /> : <Impressum />}

        <div style={styles.footer}>
          <div style={styles.footerText}>
            © 2026 Anna Hryshchenko · Alle Rechte vorbehalten
          </div>
        </div>
      </div>
    </div>
  );
}
