# Province Banner React Component

Cette petite documentation explique comment utiliser le composant `ProvincesBanner` dans un projet React.

## Ce dont vous avez besoin

- React (18+ recommandé)
- Un projet React standard (`create-react-app`, Vite, Next.js, etc.)
- Optionnel : Tailwind CSS si vous souhaitez garder les classes utilitaires telles qu’elles sont dans `banner.jsx`

## Installation

1. Copiez `banner.jsx` dans votre projet.
2. Copiez les images de `public/` ou ajustez les chemins du tableau `PROVINCES` pour pointer vers vos propres drapeaux.
3. Importez et utilisez le composant dans votre application.

## Exemple d’utilisation

```jsx
import ProvincesBanner from './banner.jsx';

function App() {
  return (
    <div>
      <ProvincesBanner />
    </div>
  );
}

export default App;
```

## Structure de données

Le composant utilise un tableau `PROVINCES` défini dans `banner.jsx` :

```js
const PROVINCES = [
  { src: '/Flag_of_Estuaire_Province,_Gabon.svg.png', name: 'Estuaire' },
  // ...
];
```

- `src` doit être un chemin accessible publiquement (par exemple depuis `public/` dans Vite ou CRA).
- `name` est utilisé comme étiquette du drapeau.

## Notes Tailwind / CSS

Le composant utilise des classes Tailwind pour le style et le comportement du défilement. Si votre projet ne contient pas Tailwind, vous pouvez soit :

- installer Tailwind CSS,
- soit remplacer les classes par votre propre CSS.

### Exemple de style CSS minimal pour l’animation

```css
.animate-marquee {
  display: flex;
  animation: marquee 18s linear infinite;
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
```

## Personnalisation

- Ajustez les sources `src` et les noms `name` dans `PROVINCES`.
- Changez les classes de style si vous ne voulez pas de Tailwind.
- Ajoutez ou retirez des éléments de bannière selon vos besoins.

## Bon usage

Ce composant est prêt à être importé dans un projet React classique. Il s’agit d’un simple composant visuel de bannière qui affiche des drapeaux et des noms de provinces avec un effet de défilement.
