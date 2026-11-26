import Settings from './features/settings/Settings';
import Button from './common/Button';
import Image from './common/Image';
import reactLogo from './assets/react.svg';

function App() {
  return (
    <>
      <Settings />
      <Button hebrewText="לחצי עליי" englishText="Click me" onClick={() => alert('Clicked!')} />
      <Image
        src={reactLogo}
        hebrewAlt="הלוגו של ריאקט"
        englishAlt="React logo"
      />
    </>
  );
}

export default App;
