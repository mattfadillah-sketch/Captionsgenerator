
import React, { useState, useCallback } from 'react';
import { generateCaptions } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import CaptionDisplay from './components/CaptionDisplay';
import Header from './components/Header';
import Loader from './components/Loader';
import { CameraIcon, SparklesIcon, ExclamationTriangleIcon } from './components/Icons';

interface UploadedImage {
  file: File;
  base64: string;
}

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [captions, setCaptions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback((file: File, base64: string) => {
    setUploadedImage({ file, base64 });
    setCaptions([]);
    setError(null);
  }, []);

  const handleGenerateCaptions = useCallback(async () => {
    if (!uploadedImage) {
      setError('Silakan unggah gambar terlebih dahulu.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setCaptions([]);

    try {
      const { base64, file } = uploadedImage;
      const generated = await generateCaptions(base64, file.type, prompt);
      setCaptions(generated);
    } catch (err) {
      console.error(err);
      setError('Gagal membuat caption. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />

        <main className="mt-8">
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="flex flex-col gap-6">
                <ImageUploader onImageUpload={handleImageUpload} />

                <div>
                  <label htmlFor="prompt" className="block text-sm font-medium text-gray-400 mb-2">
                    Gaya atau instruksi khusus (opsional)
                  </label>
                  <textarea
                    id="prompt"
                    rows={3}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 placeholder-gray-500"
                    placeholder="Contoh: Buat caption yang lucu dan singkat"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-4">
                  <button
                    onClick={handleGenerateCaptions}
                    disabled={isLoading || !uploadedImage}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <Loader />
                        <span>Membuat...</span>
                      </>
                    ) : (
                      <>
                        <SparklesIcon className="w-5 h-5" />
                        <span>Buat Caption</span>
                      </>
                    )}
                  </button>

                  <div className="mt-4 min-h-[200px]">
                      {error && (
                        <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg flex items-center gap-3">
                          <ExclamationTriangleIcon className="w-5 h-5"/>
                          <p>{error}</p>
                        </div>
                      )}
                      
                      {!isLoading && captions.length > 0 && (
                        <CaptionDisplay captions={captions} />
                      )}

                      {!isLoading && !error && captions.length === 0 && (
                        <div className="text-center text-gray-500 p-8 border-2 border-dashed border-gray-700 rounded-lg">
                           <SparklesIcon className="w-10 h-10 mx-auto mb-3 text-gray-600"/>
                           <p>Caption yang dihasilkan akan muncul di sini.</p>
                        </div>
                      )}
                  </div>
              </div>

            </div>
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Ditenagai oleh Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
