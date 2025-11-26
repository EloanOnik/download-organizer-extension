console.log('🎯 Download Organizer started!');

// File type mappings - users can modify these
const fileTypes = {
    // Images
    'jpg': 'Images',
    'jpeg': 'Images', 
    'png': 'Images',
    'gif': 'Images',
    'webp': 'Images',
    'bmp': 'Images',
    'svg': 'Images',
    
    // Documents
    'pdf': 'Documents',
    'doc': 'Documents',
    'docx': 'Documents',
    'txt': 'Documents',
    'rtf': 'Documents',
    'xls': 'Documents',
    'xlsx': 'Documents',
    'ppt': 'Documents',
    'pptx': 'Documents',
    
    // Archives
    'zip': 'Archives',
    'rar': 'Archives',
    '7z': 'Archives',
    'tar': 'Archives',
    'gz': 'Archives',
    
    // Videos
    'mp4': 'Videos',
    'mov': 'Videos',
    'avi': 'Videos',
    'mkv': 'Videos',
    'wmv': 'Videos',
    'flv': 'Videos',
    
    // Audio
    'mp3': 'Music',
    'wav': 'Music',
    'flac': 'Music',
    'ogg': 'Music',
    'm4a': 'Music',
    
    // Code
    'js': 'Code',
    'html': 'Code',
    'css': 'Code',
    'py': 'Code',
    'java': 'Code',
    'cpp': 'Code',
    'json': 'Code',
    'xml': 'Code'
};

// Main download handler
chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
    const extension = item.filename.split('.').pop().toLowerCase();
    const folder = fileTypes[extension] || 'Other';
    
    console.log(`📁 ${item.filename} → ${folder}/`);
    
    suggest({
        filename: folder + '/' + item.filename,
        conflictAction: 'uniquify'
    });
});

console.log('✅ Extension ready! File types loaded:', Object.keys(fileTypes).length);