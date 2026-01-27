import cv2
import sys
import os

# =========================
# LOAD FACE CASCADE (FIXED PATH)
# =========================
CASCADE_PATH = os.path.join(
    os.path.dirname(__file__),
    "models",
    "haarcascade_frontalface_default.xml"
)

face_cascade = cv2.CascadeClassifier(CASCADE_PATH)

if face_cascade.empty():
    print("❌ Failed to load Haar cascade:", CASCADE_PATH)
    sys.exit(1)

# =========================
# VIDEO SOURCE LOGIC
# =========================
# If video path is given → use video
# Else → use webcam (live stream)
if len(sys.argv) == 2:
    video_path = sys.argv[1]

    if not os.path.exists(video_path):
        print("❌ Video file not found:", video_path)
        sys.exit(1)

    cap = cv2.VideoCapture(video_path)
    print("📽️ Processing video file:", video_path)

else:
    cap = cv2.VideoCapture(0)
    print("🎥 Live webcam stream started")

if not cap.isOpened():
    print("❌ Cannot open video source")
    sys.exit(1)

# =========================
# PROCESS FRAMES
# =========================
print("✅ Press Q to quit")

while True:
    ret, frame = cap.read()
    if not ret:
        print("📽️ End of video stream")
        break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.3,
        minNeighbors=5,
        minSize=(60, 60)
    )

    for (x, y, w, h) in faces:
        cv2.rectangle(
            frame,
            (x, y),
            (x + w, y + h),
            (0, 255, 0),
            2
        )

    cv2.imshow("STEP 14 — Live Stream Face Detection", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

# =========================
# CLEANUP
# =========================
cap.release()
cv2.destroyAllWindows()
