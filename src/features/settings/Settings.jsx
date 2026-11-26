import { useSelector, useDispatch } from 'react-redux';
import { toggleLanguage, toggleTheme, setFontSize, resetSettings } from './settingsSlice';

export default function Settings() {
  const { language, theme, fontSize } = useSelector(state => state.settings);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Settings</h2>

      <div>
        <span>Language: {language} </span>
        <button onClick={() => dispatch(toggleLanguage())}>Change language</button>
      </div>

      <div>
        <span>Theme: {theme} </span>
        <button onClick={() => dispatch(toggleTheme())}>Change theme</button>
      </div>

      <div>
        <span>Font size: {fontSize}px </span>
        <input
          type="range"
          min={10}
          max={30}
          value={fontSize}
          onChange={(e) => dispatch(setFontSize(Number(e.target.value)))}
        />
      </div>

      <button onClick={() => dispatch(resetSettings())}>Reset</button>
    </div>
  );
}
