const path = require('path');
const fs = require('fs');
const ffmpegPath = require('ffmpeg-static');
const ffmpeg = require('fluent-ffmpeg');

ffmpeg.setFfmpegPath(ffmpegPath);

const audioDir = path.resolve(__dirname, '../static/audio');

if (!fs.existsSync(audioDir)) {
  console.error('Audio folder not found:', audioDir);
  process.exit(1);
}

const files = fs.readdirSync(audioDir).filter(f => f.toLowerCase().endsWith('.wav'));
if (!files.length) {
  console.log('No WAV files found in', audioDir);
  process.exit(0);
}

files.forEach((f) => {
  const wav = path.join(audioDir, f);
  const mp3 = path.join(audioDir, f.replace(/\.wav$/i, '.mp3'));
  if (fs.existsSync(mp3)) {
    console.log('Skipping (mp3 exists):', mp3);
    return;
  }
  console.log('Converting', wav, '->', mp3);
  ffmpeg(wav)
    .audioBitrate('192k')
    .format('mp3')
    .on('end', () => console.log('Wrote', mp3))
    .on('error', (err) => console.error('Conversion error for', wav, err))
    .save(mp3);
});
