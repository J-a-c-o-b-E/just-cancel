import HeroSection from './components/HeroSection';

function App() {
  const handleFilesSelected = (files: File[]) => {
    console.log('Files selected:', files);
    // Handle file processing here
  };

  return <HeroSection onFilesSelected={handleFilesSelected} />;
}

export default App;
