import { useSelector } from 'react-redux';

export default function Image({ src, hebrewAlt, englishAlt }) {
  const { language, theme } = useSelector(state => state.settings);

  return (
    <img
      src={src}
      alt={language === 'he' ? hebrewAlt : englishAlt}
      style={{ border: theme === 'dark' ? '5px solid black' : '5px solid lightgray' }}
    />
  );
}
