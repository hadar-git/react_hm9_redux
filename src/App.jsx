import Settings from './features/settings/Settings';
import Button from './common/Button';
import Image from './common/Image';

function App() {
  return (
    <>
      <Settings />
      <Button hebrewText="לחצי עליי" englishText="Click me" onClick={() => alert('Clicked!')} />
      <Image
        src="https://picsum.photos/300/200"
        hebrewAlt="תמונה לדוגמה"
        englishAlt="Sample image"
      />
    </>
  );
}

export default App;
