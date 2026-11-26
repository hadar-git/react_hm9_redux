import Settings from './features/settings/Settings';
import Button from './common/Button';

function App() {
  return (
    <>
      <Settings />
      <Button hebrewText="לחצי עליי" englishText="Click me" onClick={() => alert('Clicked!')} />
    </>
  );
}

export default App;
