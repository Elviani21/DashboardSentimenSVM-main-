import joblib
import os
import re
import string
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory
from ..core.config import settings

class AIEngineService:
    def __init__(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        self.model_path = os.path.join(base_dir, "..", "model", "svm_model.pkl")
        self.vectorizer_path = os.path.join(base_dir, "..", "model", "tfidf_vectorizer.pkl")
        self.model = None
        self.vectorizer = None
        
        # Inisialisasi Sastrawi
        stemmer_factory = StemmerFactory()
        self.stemmer = stemmer_factory.create_stemmer()
        
        stopword_factory = StopWordRemoverFactory()
        self.stopword_remover = stopword_factory.create_stop_word_remover()

    def load_models(self):
        """Memuat model dan vectorizer jika file tersedia."""
        if os.path.exists(self.model_path) and os.path.exists(self.vectorizer_path):
            self.model = joblib.load(self.model_path)
            self.vectorizer = joblib.load(self.vectorizer_path)
            return True
        return False

    def preprocess_text(self, text: str) -> str:
        """Melakukan preprocessing teks: Case folding, cleansing, stopword, dan stemming."""
        # Case folding
        text = text.lower()
        
        # Cleansing: Hapus tanda baca, angka, dan whitespace berlebih
        text = text.translate(str.maketrans("", "", string.punctuation))
        text = re.sub(r"\d+", "", text)
        text = text.strip()
        
        # Stopword Removal
        text = self.stopword_remover.remove(text)
        
        # Stemming
        text = self.stemmer.stem(text)
        
        return text

    def predict(self, text: str) -> str:
        """Memprediksi sentimen dari teks input."""
        if not self.model or not self.vectorizer:
            if not self.load_models():
                return "Model belum tersedia"
        
        # Preprocessing
        cleaned_text = self.preprocess_text(text)
        
        # Vectorization
        vector = self.vectorizer.transform([cleaned_text])
        
        # Prediction
        prediction = self.model.predict(vector)[0]
        
        return prediction

ai_engine = AIEngineService()
