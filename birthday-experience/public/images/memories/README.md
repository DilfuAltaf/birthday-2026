# Memory photos

Drop real photos here (WebP/AVIF preferred, JPG/PNG fine), then point an
entry at the file in `src/scenes/birthday/birthdayData.ts`:

- Background wall: `WALL_COLUMNS` in `birthdayData.ts`
  (32 entries, ids `wall-01` … `wall-32`).
- Main gallery: `GALLERY_MEMORIES` in `birthdayData.ts`
  (12 entries, ids `gallery-01` … `gallery-12`).

Example:

```ts
{
  id: 'wall-01',
  imageSrc: '/images/memories/wall-01.webp',
  imageAlt: 'A real caption written by you',
  aspect: 'portrait',
  tone: 'rose',
  decor: 'heart',
}
```

Entries without `imageSrc` render a clearly labelled placeholder frame.
Naming suggestion: match the entry id (`wall-01.webp`, `gallery-03.jpg`).
