import Welcome from './components/Welcome.jsx';

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <a className="site-header__brand" href="/" aria-label="Subhash Villa home">
          SV
        </a>
        <span className="site-header__label">Subhash Villa</span>
      </header>
      <Welcome />
      <footer className="site-footer">A little space for what I do.</footer>
    </div>
  );
}

export default App;
