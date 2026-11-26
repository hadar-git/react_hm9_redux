import { useSelector } from 'react-redux';

export default function Button({ hebrewText, englishText, onClick }) {
  const { language, theme, fontSize } = useSelector(state => state.settings);

  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: theme === 'dark' ? 'black' : 'white',
        color: theme === 'dark' ? 'white' : 'black',
        fontSize: fontSize
      }}
    >
      {language === 'he' ? hebrewText : englishText}
    </button>
  );
}
