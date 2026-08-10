# Media Transcribe cookbook

`media.transcribe` turns one buyer-authorized audio or video source into a timestamped, machine-readable transcript with hashes, warnings, and runtime evidence.

## Three ways to use it

- Run the future package locally against a file you control.
- Connect the package to a Four02 seller relay and sell the bounded outcome.
- Implement the generated seller API contract with your own ASR stack.

The current repository contains the contract design and reference manifest only. No runnable package, provider access, service availability, or GitHub release is claimed yet.

## Input

V1 accepts one scoped, buyer-uploaded audio/video artifact. The buyer may record a source URL as claimed provenance, but the runner never fetches it.

The buyer attests that it may process the media. V1 does not accept URLs, cookie jars, private account sessions, DRM-protected media, authentication bypass, paywall bypass, or arbitrary downloader flags. To process a YouTube or other hosted video, the buyer supplies a file it owns or is authorized to process; the cookbook is not a downloader.

Initial trial limits remain proposals until measured: one source, 500 MB, 60 minutes, declared codecs, and 15 minutes runtime.

## Output

- normalized transcript text;
- timestamped segments and optional word timings when the selected engine supports them;
- VTT and SRT artifacts;
- detected language and duration;
- explicit warnings for unsupported, truncated, low-audio, or timing-degraded cases;
- input, normalized-audio, transcript, VTT, and SRT SHA-256 hashes;
- acquisition method, ASR adapter/model policy, runtime digest, attempts, meter evidence, retention, and deletion state.

Diarization, translation, summarization, speaker identity, and content truth are separate capabilities. They are never implied by transcription.

## Reference pipeline

```text
VALIDATE RIGHTS + INPUT
-> ACQUIRE AUTHORIZED MEDIA
-> SNIFF TYPE + ENFORCE BYTE/DURATION/CODEC LIMITS
-> EXTRACT NORMALIZED AUDIO IN A LOCKED RUNTIME
-> TRANSCRIBE THROUGH A SELLER-APPROVED ADAPTER
-> VALIDATE TIMINGS + BUILD TXT/VTT/SRT
-> HASH + PERSIST OUTPUTS
-> DELIVER EVIDENCE
```

The initial local/container profile is network-disabled. A later provider-backed profile must declare a separate adapter policy, exact egress rules, provider rights, and causal meters. Provider credentials remain seller-scoped and never enter the buyer path, artifacts, logs, or cookbook manifest.

## Acceptance

The job succeeds when the supported source was processed within declared limits, output schemas validate, every artifact hash recomputes, transcript text is non-empty unless the source is evidenced silent, and every degradation is represented as a typed warning. Provider/runtime failure, corrupt outputs, undeclared truncation, or missing required evidence fails the job and follows the manifest refund policy.

Probabilistic word choice is not a guarantee of semantic truth. Future quality tiers require measured fixtures and clearly declared remedies.
