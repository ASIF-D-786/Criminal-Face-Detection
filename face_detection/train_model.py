import cv2
import os
import numpy as np

# ==============================
# PATHS
# ==============================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, "dataset")
MODEL_DIR = os.path.join(BASE_DIR, "models")

os.makedirs(MODEL_DIR, exist_ok=True)

# ==============================
# DATA STRUCTURES
# ==============================
faces = []
labels = []

name_to_id = {}   # person_name -> numeric_id
id_to_name = {}   # numeric_id -> person_name
current_label = 0

# ==============================
# FACE DETECTOR
# ==============================
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

if face_cascade.empty():
    raise RuntimeError("❌ Haar cascade not loaded")

# ==============================
# READ DATASET
# ==============================
for person_name in os.listdir(DATASET_PATH):
    person_folder = os.path.join(DATASET_PATH, person_name)

    if not os.path.isdir(person_folder):
        continue

    print(f"Processing person: {person_name}")

    # Assign numeric ID
    if person_name not in name_to_id:
        name_to_id[person_name] = current_label
        id_to_name[current_label] = person_name
        current_label += 1

    person_id = name_to_id[person_name]

    for image_name in os.listdir(person_folder):
        img_path = os.path.join(person_folder, image_name)

        image = cv2.imread(img_path)
        if image is None:
            print(f"⚠️ Skipping unreadable image: {img_path}")
            continue

        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        detected_faces = face_cascade.detectMultiScale(
            gray,
            scaleFactor=1.3,
            minNeighbors=5,
            minSize=(60, 60)
        )

        for (x, y, w, h) in detected_faces:
            face = gray[y:y + h, x:x + w]
            face = cv2.resize(face, (200, 200))

            faces.append(face)
            labels.append(person_id)

# ==============================
# TRAIN MODEL
# ==============================
if len(faces) == 0:
    raise RuntimeError("❌ No faces found in dataset")

recognizer = cv2.face.LBPHFaceRecognizer_create()
recognizer.train(faces, np.array(labels))

# ==============================
# SAVE MODEL & LABELS (CORRECT)
# ==============================
recognizer.save(os.path.join(MODEL_DIR, "face_model.yml"))

# 🔥 SAVE id -> name (CRITICAL FIX)
np.save(os.path.join(MODEL_DIR, "labels.npy"), id_to_name)

print("✅ Face recognition model trained successfully")
print("Saved labels (ID → Name):", id_to_name)
