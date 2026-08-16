# Aurora Header

An animated gradient-text heading component for React.

## Install

```bash
npm install aurora-header
```

## Usage

```tsx
import AuroraHeader from 'aurora-header';
import 'aurora-header/dist/index.css';

function Page() {
  return (
    <AuroraHeader
      headerType="h1"
      headerString="Aurora Header"
      colors={['#ffa500', '#ff0000', '#800080', '#0000ff']}
    />
  );
}
```

### Props

| Prop          | Type                                       | Default | Description                                                                                                          |
| ------------- | ------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------|
| `headerString`| `string`                                    | —       | Required. The text to render.                                                                                        |
| `headerType`  | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6"` | `"h1"`  | Heading level rendered. Choose one that stays sequential with the rest of the page's outline.                        |
| `colors`      | `string[]`                                  | —       | Colors used in the gradient animation, in order. Falls back to a default gradient (orange → red → purple → blue) if omitted. |

## Demo

A live playground for trying out text, heading level, and colors:

```bash
npm run dev:demo
```

## Development

```bash
npm run build    # build the library for publishing
npm run lint     # run oxlint
npm run dev:demo # run the demo playground locally
```
