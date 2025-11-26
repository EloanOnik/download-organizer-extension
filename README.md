# 📁 Download Organizer

**Your personal download assistant** - automatically sorts files into organized folders as you download them. No more messy Downloads folder!

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ What It Does

Tired of a cluttered Downloads folder? This extension automatically categorizes your downloads:

- **`photo.jpg`** → `Images/photo.jpg`
- **`document.pdf`** → `Documents/document.pdf`  
- **`song.mp3`** → `Music/song.mp3`
- **`project.zip`** → `Archives/project.zip`
- **`script.js`** → `Code/script.js`

## 🚀 Quick Start

### Installation

1. **Download this repository** (click Code → Download ZIP)
2. **Extract the ZIP file** to a folder
3. **Open Chrome** and go to `chrome://extensions/`
4. **Enable "Developer mode"** (toggle in top-right)
5. **Click "Load unpacked"** and select the extracted folder
6. **Done!** Start downloading and watch the magic happen 🎉

### How to Use

1. **Download any file** as you normally would
2. **When the save dialog appears**, don't change the folder!
3. **Just click "Save"** - the extension handles the rest
4. **Check your Downloads folder** - files are now organized!

## ⚙️ Customization

### Adding New File Types

Edit the `fileTypes` object in `background.js`:

```javascript
const fileTypes = {
    // Add your custom types here:
    'psd': 'Design Files',
    'ai': 'Design Files',
    'epub': 'E-Books',
    'mkv': 'Movies',
    
    // Or modify existing ones:
    'mp3': 'Audio Files',
    'jpg': 'Photos'
};
```

### Steps to Apply Changes:
1. Open `background.js` in any text editor
2. Modify the `fileTypes` object
3. Go to `chrome://extensions/`
4. Click the refresh icon on the extension
5. Changes are live! 🔄

## 📁 Supported File Types

| Category | File Formats |
|----------|--------------|
| **Images** | jpg, jpeg, png, gif, webp, bmp, svg |
| **Documents** | pdf, doc, docx, txt, rtf, xls, xlsx, ppt, pptx |
| **Archives** | zip, rar, 7z, tar, gz |
| **Videos** | mp4, mov, avi, mkv, wmv, flv |
| **Audio** | mp3, wav, flac, ogg, m4a |
| **Code** | js, html, css, py, java, cpp, json, xml |
| **Other** | Everything else goes to "Other" folder |

## 🛠️ For Developers

### Project Structure
```
download-organizer-extension/
├── manifest.json      # Extension configuration
├── background.js      # Main logic with file type mappings
└── README.md          # This file
```

### How It Works
- Listens to Chrome's `downloads.onDeterminingFilename` event
- Extracts file extension from filename
- Maps extension to folder name using the `fileTypes` object
- Suggests new file path to Chrome
- Chrome saves file to organized location

### Extending Functionality
You can easily add:
- Custom file type categories
- Smart folder naming based on date/source
- File duplication handling
- User configuration interface

## ❓ FAQ

**Q: Does this work with existing files in my Downloads folder?**  
A: No, it only organizes new downloads. For existing files, use the desktop version.

**Q: Can I use this on Firefox/Edge?**  
A: Currently Chrome-only, but the code can be adapted for other browsers.

**Q: What if I want to save a file to a different location?**  
A: You can still manually choose a different folder in the save dialog.

**Q: Is my download data being collected?**  
A: No! Everything happens locally in your browser.

## 🐛 Troubleshooting

**Extension not working?**
- Make sure Developer Mode is enabled
- Reload the extension after making code changes
- Check Chrome's extension console for errors
- Ensure you're not changing the save folder manually

**File not being sorted?**
- Check if the file extension is in the `fileTypes` object
- Make sure you're clicking "Save" without changing the folder
- Verify the extension is enabled in `chrome://extensions/`

## 🤝 Contributing

Found a bug? Want to add more file types? Contributions welcome!

1. Fork the repository
2. Add your file type mappings
3. Submit a pull request
4. Help others stay organized! 📂

## 📄 License

MIT License - feel free to use, modify, and share!

---

**⭐ If this extension helps you, give it a star on GitHub!**

**Happy downloading!** 🎉