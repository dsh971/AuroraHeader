import { useState } from 'react';
import AuroraHeader from '../src/index';

type HeaderLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface ColorEntry {
  id: string;
  value: string;
}

const HEADER_LEVELS: HeaderLevel[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

const DEFAULT_COLORS: ColorEntry[] = [
  { id: crypto.randomUUID(), value: '#9d45b5' },
  { id: crypto.randomUUID(), value: '#4848f9' },
  { id: crypto.randomUUID(), value: '#ffa500' },
  { id: crypto.randomUUID(), value: '#e5a4a4' },
];

function buildSnippet(headerType: HeaderLevel, headerText: string, colors: ColorEntry[]) {
  const lines = [
    headerType !== 'h1' ? `  headerType="${headerType}"` : null,
    `  headerString="${headerText}"`,
    colors.length > 0 ? `  colors={[${colors.map((c) => `"${c.value}"`).join(', ')}]}` : null,
  ].filter((line): line is string => line !== null);

  return `<AuroraHeader\n${lines.join('\n')}\n/>`;
}

function App() {
  const [headerText, setHeaderText] = useState('Header Text');
  const [headerType, setHeaderType] = useState<HeaderLevel>('h1');
  const [colors, setColors] = useState<ColorEntry[]>(DEFAULT_COLORS);
  const [copied, setCopied] = useState(false);

  const updateColor = (id: string, value: string) => {
    setColors((prev) => prev.map((c) => (c.id === id ? { ...c, value } : c)));
  };

  const removeColor = (id: string) => {
    setColors((prev) => prev.filter((c) => c.id !== id));
  };

  const addColor = () => {
    setColors((prev) => [...prev, { id: crypto.randomUUID(), value: '#ffffff' }]);
  };

  const snippet = buildSnippet(headerType, headerText, colors);

  const copySnippet = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main className="demo-page">
      <div className="demo-preview">
        <AuroraHeader
          headerType={headerType}
          headerString={headerText || 'Aurora Header'}
          colors={colors.length > 0 ? colors.map((c) => c.value) : undefined}
        />
      </div>

      <div className="demo-controls">
        <label className="demo-field">
          <span>Header text</span>
          <input
            type="text"
            value={headerText}
            onChange={(e) => setHeaderText(e.target.value)}
          />
        </label>

        <label className="demo-field">
          <span>Heading level</span>
          <select
            value={headerType}
            onChange={(e) => setHeaderType(e.target.value as HeaderLevel)}
          >
            {HEADER_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>

        <div className="demo-field">
          <span>Colors</span>
          <ul className="demo-color-list">
            {colors.map((color) => (
              <li key={color.id} className="demo-color-row">
                <input
                  type="color"
                  value={color.value}
                  onChange={(e) => updateColor(color.id, e.target.value)}
                />
                <input
                  type="text"
                  value={color.value}
                  onChange={(e) => updateColor(color.id, e.target.value)}
                  pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
                />
                <button
                  type="button"
                  onClick={() => removeColor(color.id)}
                  aria-label="Remove color"
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={addColor}>
            + Add color
          </button>
        </div>

        <div className="demo-field">
          <span>Snippet</span>
          <pre className="demo-snippet">
            <code>{snippet}</code>
          </pre>
          <button type="button" onClick={copySnippet}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;
