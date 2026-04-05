# Image Restriction Toggle

## Option

Add a toggle in `config.js` to enable/disable image restrictions:

```javascript
// In config.js
imageProtection: {
    disableRightClick: true,
    disableDrag: true,
    disableTouchHold: true,
    disableSelection: true
}
```

## What Each Does

| Setting | Prevents | Use Case |
|---------|----------|----------|
| `disableRightClick` | Right-click context menu on images | Basic protection |
| `disableDrag` | Dragging images to desktop | Stops easy save |
| `disableTouchHold` | Long-press on mobile | Prevents "Save Image" |
| `disableSelection` | Selecting/highlighting images | Clean look |

## What Cannot Be Prevented

- **Screenshots** - Users can always screenshot the page
- **Browser "Save Page"** - Can save entire page
- **DevTools** - Can download images via F12
- **URL discovery** - Image URLs are visible in page source

## Recommendation

For a private biodata page shared with one person:
- **Enable restrictions** - Good for basic deterrent
- **Disable restrictions** - Better user experience, no annoyance

The other person won't try to steal images - it's just a simple biodata page.

---

**Question:** Should I add this toggle to config.js and update the JavaScript to respect these settings?
