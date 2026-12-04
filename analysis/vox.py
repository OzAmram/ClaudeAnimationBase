import whisper, json, librosa, numpy as np
m = whisper.load_model('large-v3')
v = '/workspace/ban-rsi/analysis/sep/htdemucs/song44/vocals.wav'
r = m.transcribe(v, word_timestamps=True, language='en', condition_on_previous_text=False,
    initial_prompt="Altman, Dario, Congress. Ban R-S-I. Keep a human in the loop. Don't lose the off switch.")
json.dump(r, open('/workspace/ban-rsi/analysis/whisper_vox.json','w'), indent=1)
for s in r['segments']:
    print(f"{s['start']:7.2f} {s['end']:7.2f} " + ' '.join(f"{w['word'].strip()}@{w['start']:.2f}" for w in s['words']))
y, sr = librosa.load(v, sr=16000)
rms = librosa.feature.rms(y=y, hop_length=8000)[0]
print('vocal rms per 0.5s:'); print(' '.join(f"{i*0.5:.0f}:{x:.2f}" for i,x in enumerate(rms) if i%2==0))
