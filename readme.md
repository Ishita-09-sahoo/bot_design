## Folder Structure

```
keus-bot/
├── README.md
├── .gitignore
├── requirements.txt
│
├── robot/                          # Runs ON the Raspberry Pi
│   ├── main.py                     # Entry point — state machine loop
│   ├── config.py                   # All pins, thresholds, Wi-Fi settings
│   │
│   ├── navigation/
│   │   ├── line_follower.py        # IR/camera line following logic
│   │   ├── junction_handler.py     # Branch/turn decisions
│   │   └── motor_controller.py     # PWM, speed, direction
│   │
│   ├── obstacle/
│   │   ├── detector.py             # Ultrasonic/IR obstacle detection
│   │   └── avoidance.py            # Detour logic + path recovery
│   │
│   ├── vision/
│   │   ├── camera.py               # Camera init, frame capture
│   │   ├── classifier.py           # Run inference on captured frame
│   │   └── model/
│   │       └── model.tflite        # Your trained model goes here
│   │
│   └── comms/
│       └── wifi_server.py          # Flask/FastAPI server on Pi
│
├── dashboard/                      # Web UI — opened on laptop browser
│   ├── index.html                  # Single page dashboard
│   ├── style.css
│   └── app.js                      # Fetches data from Pi server
│
├── training/                       # Run on laptop, not Pi
│   ├── train.py                    # Train model on 50-100 images
│   ├── dataset/                    # Your labeled images go here
│   │   ├── class_1/
│   │   └── class_2/ ...
│   └── export_tflite.py            # Convert to tflite for Pi
│
├── docs/
│   ├── architecture.md
│   ├── circuit_schematic.png
│   ├── BOM.md                      # Bill of Materials
│   └── setup.md                    # How to run everything
│
└── scripts/
    ├── install.sh                  # Pi setup script
    └── calibrate.py                # Sensor/camera calibration
```