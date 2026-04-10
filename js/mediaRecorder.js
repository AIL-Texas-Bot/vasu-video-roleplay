// js/mediaRecorder.js

let mediaRecorder;
let recordedChunks = [];
let stream;

// Target ~1.5 Mbps video — keeps a 10-min session under ~110MB
// Gemini File API accepts up to 2GB but smaller = faster upload + cheaper tokens
const VIDEO_BITS_PER_SECOND = 1_500_000;

/**
 * Request camera + microphone access and attach to a video element.
 * Returns { success: boolean, error?: string }
 */
export async function initCamera(videoElement) {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        videoElement.srcObject = stream;
        return { success: true };
    } catch (err) {
        console.error('[mediaRecorder] Camera access denied:', err);

        // Return structured error so the UI can display it inline (no alert)
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            return { success: false, error: 'Camera and microphone access was denied. Please enable permissions in your browser settings and try again.' };
        }
        if (err.name === 'NotFoundError') {
            return { success: false, error: 'No camera or microphone found. Please connect a device and try again.' };
        }
        return { success: false, error: 'Could not access your camera. Please check your device and browser settings.' };
    }
}

/**
 * Begin recording the active stream.
 * Uses a 1-second timeslice so data is saved incrementally,
 * protecting against browser crashes mid-session.
 */
export function startRecording() {
    if (!stream) return false;

    recordedChunks = [];

    const options = { mimeType: 'video/webm; codecs=vp8,opus', videoBitsPerSecond: VIDEO_BITS_PER_SECOND };

    try {
        mediaRecorder = new MediaRecorder(stream, options);
    } catch (e) {
        console.warn('[mediaRecorder] VP8/Opus not supported, falling back to default webm');
        try {
            mediaRecorder = new MediaRecorder(stream, { videoBitsPerSecond: VIDEO_BITS_PER_SECOND });
        } catch (e2) {
            mediaRecorder = new MediaRecorder(stream);
        }
    }

    mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };

    // 1000ms timeslice — ondataavailable fires every second
    // Protects against data loss if the session is interrupted
    mediaRecorder.start(1000);
    console.log(`[mediaRecorder] Recording started | bitrate: ${VIDEO_BITS_PER_SECOND / 1000} Kbps`);
    return true;
}

/**
 * Stop recording and return the complete Blob.
 * Also stops all camera/mic tracks to release the device.
 * @returns {Promise<Blob|null>}
 */
export function stopRecording() {
    return new Promise((resolve) => {
        if (!mediaRecorder || mediaRecorder.state === 'inactive') {
            resolve(null);
            return;
        }

        mediaRecorder.onstop = () => {
            const blob = new Blob(recordedChunks, { type: 'video/webm' });
            const sizeMB = (blob.size / 1024 / 1024).toFixed(2);
            console.log(`[mediaRecorder] Recording stopped | size: ${sizeMB} MB`);
            resolve(blob);

            // Release camera and mic tracks
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                stream = null;
            }
        };

        mediaRecorder.stop();
    });
}
