import React, { useState, useEffect } from 'react';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Create preview URL when image selected
  useEffect(() => {
    if (!selectedImage) {
      setImagePreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedImage);
    setImagePreviewUrl(objectUrl);

    // Cleanup on unmount or when selectedImage changes
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImage]);

  const handleImageChange = (e) => {
    setSelectedImage(e.target.files[0]);
    setResult(null);
  };

  const handleSubmit = async () => {
    if (!selectedImage) {
      alert('Please select an image first');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      const response = await fetch('http://localhost:5000/check_plant', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to get prediction');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.app}>
      <div style={styles.card}>
        <h1 style={styles.title}>🌿 Plant Health Checker</h1>

        <label htmlFor="file-upload" style={styles.uploadLabel}>
          {selectedImage ? selectedImage.name : 'Choose a leaf image'}
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />
        </label>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{ ...styles.button, ...(loading ? styles.buttonDisabled : {}) }}
        >
          {loading ? 'Checking...' : 'Check Plant'}
        </button>

        {result && (
          <div style={styles.result}>
            {imagePreviewUrl && (
              <img
                src={imagePreviewUrl}
                alt="Uploaded leaf"
                style={styles.previewImage}
              />
            )}
            <h3>
              Disease: <span style={{ color: '#27ae60' }}>{result.disease}</span>
            </h3>
            <p>Solution: {result.solution}</p>
          </div>
        )}
      </div>
      <footer style={styles.footer}>
        <small>Made with 💚 for your school project</small>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: 20,
  },
  card: {
    background: 'white',
    padding: 30,
    borderRadius: 15,
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    maxWidth: 400,
    width: '100%',
    textAlign: 'center',
  },
  title: {
    marginBottom: 30,
    color: '#2c3e50',
  },
  uploadLabel: {
    display: 'inline-block',
    padding: '12px 25px',
    backgroundColor: '#27ae60',
    color: 'white',
    borderRadius: 30,
    cursor: 'pointer',
    fontWeight: 'bold',
    marginBottom: 20,
    userSelect: 'none',
    boxShadow: '0 4px 10px rgba(39, 174, 96, 0.4)',
    transition: 'background-color 0.3s ease',
  },
  button: {
    backgroundColor: '#2980b9',
    border: 'none',
    padding: '12px 30px',
    borderRadius: 30,
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: 16,
    width: '100%',
    boxShadow: '0 4px 10px rgba(41, 128, 185, 0.4)',
    transition: 'background-color 0.3s ease',
  },
  buttonDisabled: {
    backgroundColor: '#7f8c8d',
    cursor: 'not-allowed',
  },
  result: {
    marginTop: 25,
    textAlign: 'left',
    backgroundColor: '#ecf0f1',
    padding: 15,
    borderRadius: 12,
    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)',
  },
  previewImage: {
    maxWidth: '100%',
    borderRadius: 12,
    marginBottom: 15,
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  footer: {
    marginTop: 40,
    color: '#34495e',
  },
};

export default App;
