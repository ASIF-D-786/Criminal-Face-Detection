from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
import os
import uuid

app = Flask(__name__)
CORS(app)

# ==========================
# BASE DIRECTORIES
# ==========================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")

IMAGE_DIR = os.path.join(UPLOAD_DIR, "images")
VIDEO_DIR = os.path.join(UPLOAD_DIR, "videos")

os.makedirs(IMAGE_DIR, exist_ok=True)
os.makedirs(VIDEO_DIR, exist_ok=True)

# ==========================
# LOAD FACE CASCADE
# ==========================
FACE_CASCADE = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

# ==========================
# LOAD FACE RECOGNITION MODEL
# ==========================
MODEL_PATH = os.path.join(BASE_DIR, "models", "face_model.yml")
LABELS_PATH = os.path.join(BASE_DIR, "models", "labels.npy")

recognizer = cv2.face.LBPHFaceRecognizer_create()
recognizer.read(MODEL_PATH)

label_ids = np.load(LABELS_PATH, allow_pickle=True).item()
labels = {v: k for k, v in label_ids.items()}

# ==========================
# HELPER: PROCESS FACE
# ==========================
def recognize_faces_from_gray(gray):
    faces = FACE_CASCADE.detectMultiScale(
        gray,
        scaleFactor=1.3,
        minNeighbors=5
    )

    results = []

    for (x, y, w, h) in faces:
        roi = gray[y:y + h, x:x + w]
        roi = cv2.resize(roi, (200, 200))

        label_id, confidence = recognizer.predict(roi)
        name = labels.get(label_id, "Unknown")

        results.append({
            "name": name,
            "confidence": float(confidence)
        })

    return results

# ==========================
# FACE RECOGNITION ENDPOINT
# ==========================
@app.route("/recognize", methods=["POST"])
def recognize():

    if "media" not in request.files:
        return jsonify({"error": "No media file provided"}), 400

    file = request.files["media"]
    filename = file.filename.lower()

    # ==========================
    # IMAGE PROCESSING
    # ==========================
    if filename.endswith((".jpg", ".jpeg", ".png")):

        image_path = os.path.join(IMAGE_DIR, f"{uuid.uuid4().hex}.jpg")
        file.save(image_path)

        image = cv2.imread(image_path)
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        results = recognize_faces_from_gray(gray)

        os.remove(image_path)

        return jsonify({
            "media_type": "IMAGE",
            "faces_detected": len(results),
            "results": results
        })

    # ==========================
    # VIDEO PROCESSING (BASIC)
    # ==========================
    elif filename.endswith((".mp4", ".avi", ".mov")):

        video_path = os.path.join(VIDEO_DIR, f"{uuid.uuid4().hex}.mp4")
        file.save(video_path)

        cap = cv2.VideoCapture(video_path)
        frame_count = 0
        results = []

        while cap.isOpened() and frame_count < 30:  # process first 30 frames only
            ret, frame = cap.read()
            if not ret:
                break

            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            frame_results = recognize_faces_from_gray(gray)

            if frame_results:
                results.extend(frame_results)

            frame_count += 1

        cap.release()
        os.remove(video_path)

        return jsonify({
            "media_type": "VIDEO",
            "frames_processed": frame_count,
            "faces_detected": len(results),
            "results": results
        })

    else:
        return jsonify({"error": "Unsupported media type"}), 415


# ==========================
# START FLASK SERVER
# ==========================
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
