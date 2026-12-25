import { useEffect, useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { renderShareImage } from '../../utils/shareImage';
import { buildShareText, linkedInUrl, blueskyUrl } from '../../utils/shareText';
import './SharePanel.css';

const FILE_NAME = 'meine-neue-jobbezeichnung.jpg';

const downloadImage = (url) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = FILE_NAME;
  link.click();
};

const SharePanel = ({ title, background }) => {
  const [image, setImage] = useState(null); // { file, png, url, title, background }
  const [message, setMessage] = useState('');

  // Render ahead of the click: browsers only allow sharing right after a user action
  useEffect(() => {
    let active = true;
    let url;
    renderShareImage(title, background)
      .then(({ jpeg, png }) => {
        if (!active) return;
        url = URL.createObjectURL(jpeg);
        setImage({ file: new File([jpeg], FILE_NAME, { type: 'image/jpeg' }), png, url, title, background });
        setMessage('');
      })
      .catch(() => active && setMessage('Das Bild konnte nicht erstellt werden. Bitte zieh noch einmal.'));
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [title, background]);

  // The previous image stays visible until the new one is drawn, so the page does not jump
  const ready = image?.title === title && image?.background === background;
  const canShareFile = Boolean(image && navigator.canShare?.({ files: [image.file] }));
  // On phones the share sheet leads straight into the apps, including Instagram
  const useShareSheet = canShareFile && window.matchMedia('(pointer: coarse)').matches;

  const shareWithSystem = async (data) => {
    try {
      await navigator.share({ files: [image.file], ...data });
    } catch (error) {
      if (error.name !== 'AbortError') {
        downloadImage(image.url);
        setMessage('Teilen hat nicht geklappt. Das Bild ist gespeichert, du kannst es selbst hochladen.');
      }
    }
  };

  // Instagram has no share link for web pages and takes no text along with the image
  const shareToInstagram = () => {
    navigator.clipboard
      ?.writeText(buildShareText(title))
      .then(() => setMessage('Wähle im Menü Instagram. Der Text ist kopiert, du kannst ihn dort einfügen.'))
      .catch(() => {});
    setMessage('Wähle im Menü Instagram.');
    shareWithSystem();
  };

  // LinkedIn and Bluesky accept text by link, but no image: it travels via the clipboard
  const shareTo = async (network, composeUrl) => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': image.png })]);
      setMessage(`Das Bild ist kopiert. Füge es im Beitrag auf ${network} mit Strg+V oder Cmd+V ein.`);
    } catch {
      downloadImage(image.url);
      setMessage(`Das Bild ist gespeichert. Füge es im Beitrag auf ${network} hinzu.`);
    }
    window.open(composeUrl, '_blank', 'noopener');
  };

  const saveImage = () => {
    downloadImage(image.url);
    setMessage('Das Bild ist gespeichert und passt auch für Instagram.');
  };

  return (
    <div className="share-panel">
      {image && (
        <img
          className="share-preview"
          src={image.url}
          width="1080"
          height="1350"
          alt={`Bild zum Teilen: Meine neue Jobbezeichnung, ${title}. Eine Initiative von 36sustainability.`}
        />
      )}

      <div className="share-actions">
        <h3>Jobbezeichnung teilen</h3>
        {useShareSheet ? (
          <>
            <button
              type="button"
              className="share-button"
              disabled={!ready}
              onClick={() => shareWithSystem({ text: buildShareText(title) })}
            >
              <Share2 size={18} aria-hidden="true" /> Teilen
            </button>
            <button type="button" className="share-button" disabled={!ready} onClick={shareToInstagram}>
              <Share2 size={18} aria-hidden="true" /> Instagram
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="share-button"
              disabled={!ready}
              onClick={() => shareTo('LinkedIn', linkedInUrl(title))}
            >
              <Share2 size={18} aria-hidden="true" /> LinkedIn
            </button>
            <button
              type="button"
              className="share-button"
              disabled={!ready}
              onClick={() => shareTo('Bluesky', blueskyUrl(title))}
            >
              <Share2 size={18} aria-hidden="true" /> Bluesky
            </button>
          </>
        )}
        <button type="button" className="share-button secondary" disabled={!ready} onClick={saveImage}>
          <Download size={18} aria-hidden="true" /> Bild speichern
        </button>
        {/* In-app browsers often block downloads, a long press on the image always works */}
        <p className="touch-hint">Oder das Bild gedrückt halten und sichern.</p>
        <p className="share-message" role="status">{message}</p>
      </div>
    </div>
  );
};

export default SharePanel;
