function JSXDemo() {
  const elementJSX = <h1 classname="titre">Bonjour JSX</h1>;

  const elementJS = React.createElement(
    'h1',
    { className: 'titre' },
    'Bonjour JavaScript pur'
  );

  return (
   <div>
      {elementJSX}
      <label htmlFor="champ">Entrez votre nom :</label>
      <input id="champ" />
    </div>
  );

}

export default JSXDemo;