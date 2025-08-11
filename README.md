# Plant Health Checker Demo

This project contains:

- **backend/** : Flask API server with a dummy plant disease classifier.
- **frontend/** : React app to upload images and show prediction results.

## Setup Backend

1. Navigate to backend folder:
   ```
   cd backend
   ```
2. (Optional) Create virtual environment and activate:
   ```
   python3 -m venv venv
   source venv/bin/activate    # Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
4. Run the Flask server:
   ```
   python app.py
   ```

Backend runs at: http://localhost:5000

## Setup Frontend

1. Open a new terminal, go to frontend folder:
   ```
   cd frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Run React app:
   ```
   npm start
   ```

Frontend runs at: http://localhost:3000

## Usage

- Open frontend URL.
- Upload a plant leaf image.
- Click "Check Plant".
- See detected disease and solution.

---

## Notes

- This demo backend randomly selects disease (no real ML) to keep things simple.
- You can replace backend code to load your own trained model.