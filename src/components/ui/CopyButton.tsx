import { useState } from 'react';

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [result, setResult] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult('Kopiert.');
    } catch {
      setResult('Kopieren nicht möglich. Bitte den Text manuell markieren und kopieren.');
    }
  }

  return (
    <div className="blue-copy">
      <button type="button" className="blue-action" onClick={copy}>{label}</button>
      <span role="status">{result}</span>
    </div>
  );
}
