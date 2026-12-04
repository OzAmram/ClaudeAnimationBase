import whisper, librosa, json, numpy as np, sys
SONG = '/workspace/ban-rsi/BAN_RSI_full_song.m4a'
OUT = '/workspace/ban-rsi/analysis'
y, sr = librosa.load(OUT+'/song.wav', sr=22050, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units='time')
onset = librosa.onset.onset_strength(y=y, sr=sr)
rms = librosa.feature.rms(y=y)[0]; rt = librosa.times_like(rms, sr=sr)
json.dump({'tempo': float(np.atleast_1d(tempo)[0]), 'beats': [float(b) for b in beats],
           'rms': [[float(t), float(r)] for t, r in zip(rt[::20], rms[::20])]}, open(f'{OUT}/beats.json', 'w'))
print('tempo', tempo, 'nbeats', len(beats), 'first', beats[:8])
lyr = open('/workspace/ban-rsi/lyrics.txt').read()
m = whisper.load_model('large-v3')
r = m.transcribe(SONG, word_timestamps=True, language='en', initial_prompt=lyr.replace('\n', ' ')[:800])
json.dump(r, open(f'{OUT}/whisper.json', 'w'), indent=1)
for s in r['segments']: print(f"{s['start']:7.2f} {s['end']:7.2f} {s['text']}")
