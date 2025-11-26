console.log('🎯 Download Organizer запущен!');

let fileTypes = {};
let configCache = {};

// Загружаем настройки из config.json
async function loadConfig() {
    try {
        const response = await fetch(chrome.runtime.getURL('config.json'));
        const config = await response.json();
        fileTypes = config.fileTypes;
        console.log('✅ Настройки загружены из config.json');
    } catch (error) {
        // Если config.json нет - используем стандартные
        fileTypes = {
            'jpg': 'Images',
            'pdf': 'Documents', 
            'txt': 'Documents'
        };
        console.log('⚠️ Используются стандартные настройки');
    }
}

// Перезагружаем настройки по команде
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "reloadConfig") {
        loadConfig();
        sendResponse({status: "config reloaded"});
    }
});

// Основная логика
chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
    const extension = item.filename.split('.').pop().toLowerCase();
    const folder = fileTypes[extension] || 'Other';
    
    suggest({
        filename: folder + '/' + item.filename,
        conflictAction: 'uniquify'
    });
});

// Загружаем настройки при старте
loadConfig();