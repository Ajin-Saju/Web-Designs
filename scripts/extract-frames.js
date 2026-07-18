/**
 * Hue & Fit Frame Extraction Script
 * 
 * This script extracts exactly 300 optimized JPEG frames from an MP4 video 
 * for use in the scroll-bound canvas component.
 * 
 * Dependencies: 
 *   - Node.js (v14+)
 *   - FFmpeg installed and added to your system PATH
 * 
 * Usage:
 *   1. Place your video in the project root directory and name it "video.mp4"
 *      (or specify a path as an argument: node scripts/extract-frames.js path/to/video.mov)
 *   2. Run the script:
 *      node scripts/extract-frames.js
 */

const { exec, execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const DEFAULT_VIDEO_NAME = "video.mp4";
const TARGET_FRAME_COUNT = 300;
const OUTPUT_DIR = path.join(__dirname, "../public/frames");

// Get input video path from arguments
const args = process.argv.slice(2);
const videoPath = args[0] ? path.resolve(args[0]) : path.join(__dirname, "..", DEFAULT_VIDEO_NAME);

console.log("\n=== Hue & Fit Frame Extractor ===");

// 1. Verify FFmpeg installation
try {
  execSync("ffmpeg -version", { stdio: "ignore" });
} catch (err) {
  console.error("\n[ERROR] FFmpeg was not found on your system.");
  console.error("Please install FFmpeg to run this script:\n");
  console.error("  - macOS: brew install ffmpeg");
  console.error("  - Windows: choco install ffmpeg  (or download from https://ffmpeg.org/download.html)");
  console.error("  - Ubuntu/Linux: sudo apt install ffmpeg\n");
  console.error("Alternatively, you can manually run this command if FFmpeg is installed elsewhere:");
  console.error(`  ffmpeg -i video.mp4 -vf "scale=1280:-1,fps=15" -q:v 4 -vframes 300 public/frames/frame_%03d.jpg\n`);
  process.exit(1);
}

// 2. Check if video exists
if (!fs.existsSync(videoPath)) {
  console.error(`\n[ERROR] Input video not found at: ${videoPath}`);
  console.error("Please place a video named 'video.mp4' in the project root folder,");
  console.error("or specify the path as an argument, for example:");
  console.error("  node scripts/extract-frames.js C:\\Users\\Name\\Videos\\workout.mp4\n");
  process.exit(1);
}

console.log(`- Input video: ${videoPath}`);

// 3. Create output directory if it doesn't exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(`- Created output folder: ${OUTPUT_DIR}`);
} else {
  console.log(`- Output folder exists: ${OUTPUT_DIR}`);
  console.log("- Clearing existing frames in output folder to prevent conflicts...");
  const files = fs.readdirSync(OUTPUT_DIR);
  for (const file of files) {
    if (file.startsWith("frame_") && file.endsWith(".jpg")) {
      fs.unlinkSync(path.join(OUTPUT_DIR, file));
    }
  }
}

// 4. Probe video duration to calculate exact frame rate
console.log("- Querying video duration...");
const ffprobeCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${videoPath}"`;

exec(ffprobeCmd, (error, stdout, stderr) => {
  let duration = 10; // Default fallback duration in seconds
  
  if (error) {
    console.warn("  [Warning] Could not fetch exact video duration using ffprobe. Using standard extraction.");
  } else {
    duration = parseFloat(stdout.trim());
    if (isNaN(duration)) duration = 10;
    console.log(`  - Video duration: ${duration.toFixed(2)} seconds`);
  }

  // Calculate required FPS to get exactly 300 frames: FPS = 300 / duration
  const requiredFps = TARGET_FRAME_COUNT / duration;
  console.log(`  - Calculated frame rate: ${requiredFps.toFixed(4)} frames per second`);

  // 5. Run FFmpeg extraction
  // -q:v 4 sets a very high quality JPEG (scale 1-31, lower is better. 4 is excellent balance of compression/quality)
  // scale=1280:-1 scales width to 1280px (perfect for performance on mobile/retina displays) and preserves aspect ratio
  console.log("\n- Starting frame extraction with FFmpeg. Please wait...");
  
  const ffmpegCmd = `ffmpeg -i "${videoPath}" -vf "scale=1280:-1,fps=${requiredFps.toFixed(5)}" -q:v 4 -vframes ${TARGET_FRAME_COUNT} "${path.join(OUTPUT_DIR, "frame_%03d.jpg")}"`;
  
  const startTime = Date.now();
  
  exec(ffmpegCmd, (ffErr, ffStdout, ffStderr) => {
    if (ffErr) {
      console.error("\n[ERROR] FFmpeg extraction failed:");
      console.error(ffStderr || ffErr.message);
      process.exit(1);
    }
    
    const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(1);
    const generatedFiles = fs.readdirSync(OUTPUT_DIR).filter(f => f.startsWith("frame_") && f.endsWith(".jpg"));
    
    console.log("\n=== Success! ===");
    console.log(`- Extracted ${generatedFiles.length} frames in ${elapsedTime}s`);
    console.log(`- Output files: public/frames/frame_001.jpg ... frame_${String(generatedFiles.length).padStart(3, "0")}.jpg`);
    console.log("- Ready to scroll! Start your Next.js server and open http://localhost:3000/huefit\n");
  });
});
