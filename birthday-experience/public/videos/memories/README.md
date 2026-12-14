# Memory clips

Drop short looping clips here (MP4/WebM, muted-friendly, no audio track
needed), then reference one from a wall entry in
`src/scenes/birthday/birthdayData.ts` via `videoSrc`. The wall plays it
muted/looped/autoplay and falls back to `posterSrc` (or `imageSrc`, or the
placeholder frame) if playback fails.

Example:

```ts
{
  id: 'wall-05',
  videoSrc: '/videos/memories/wall-05.mp4',
  posterSrc: '/images/memories/wall-05.webp',
  imageAlt: 'A real caption written by you',
  aspect: 'wide',
  tone: 'rose',
  decor: 'star',
}
```
