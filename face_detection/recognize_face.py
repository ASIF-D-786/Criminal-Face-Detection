import cv2
import numpy as np
import os

# =========================
# PATH CONFIGURATION
# =========================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "models", "face_model.yml")
LABELS_PATH = os.path.join(BASE_DIR, "models", "labels.npy")
CASCADE_PATH = os.path.join(
    BASE_DIR, "models", "haarcascade_frontalface_default.xml"
)

# =========================
# THRESHOLDS (CRITICAL)
# =========================
DISTANCE_THRESHOLD = 60  # Lower = stricter
CONFIDENCE_THRESHOLD = 70  # Higher = stricter

# =========================
# LOAD MODELS
# =========================
face_cascade = cv2.CascadeClassifier(CASCADE_PATH)
if face_cascade.empty():
    raise RuntimeError("❌ Failed to load Haar cascade")

recognizer = cv2.face.LBPHFaceRecognizer_create()
recognizer.read(MODEL_PATH)

labels = np.load(LABELS_PATH, allow_pickle=True).item()

print("✅ Face model, labels, and cascade loaded")


# =========================
# CONFIDENCE CALCULATION
# =========================
def calculate_confidence(distance: float) -> float:
    """
    Convert LBPH distance to confidence %
    Lower distance = higher confidence
    """
    if distance >= 100:
        return 0.0
    return round(100 - distance, 2)


# =========================
# FACE RECOGNITION FUNCTION
# =========================
def recognize_faces(image_path: str):
    if not os.path.exists(image_path):
        raise RuntimeError(f"❌ Image not found: {image_path}")

    image = cv2.imread(image_path)
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.3,
        minNeighbors=5,
        minSize=(60, 60)
    )

    results = []

    for (x, y, w, h) in faces:
        face_roi = gray[y:y + h, x:x + w]
        face_roi = cv2.resize(face_roi, (200, 200))

        label, distance = recognizer.predict(face_roi)
        confidence = calculate_confidence(distance)

        # ✅ FINAL DECISION LOGIC
        if distance <= DISTANCE_THRESHOLD and confidence >= CONFIDENCE_THRESHOLD:
            name = labels.get(label, "UNKNOWN")
            status = "MATCH"
        else:
            name = "UNKNOWN"
            status = "UNKNOWN"
        print("DEBUG → Predicted label:", label)
        print("DEBUG → Available labels:", labels)

        results.append({
            "name": name,
            "confidence": confidence,
            "distance": round(distance, 2),
            "status": status
        })

    return {
        "faces_detected": len(faces),
        "results": results
    }


# =========================
# TEST RUN
# =========================
if __name__ == "__main__":
    test_image = os.path.join(BASE_DIR, "img.png")
    output = recognize_faces(test_image)
    print(output)
