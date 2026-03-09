// Fuzzy search - tìm kiếm gần đúng
exports.fuzzyMatch = (text, pattern) => {
    if (!pattern) return true;
    
    text = text.toLowerCase();
    pattern = pattern.toLowerCase();
    
    // Exact match
    if (text.includes(pattern)) return true;
    
    // Fuzzy match 
    let patternIndex = 0;
    for (let i = 0; i < text.length && patternIndex < pattern.length; i++) {
        if (text[i] === pattern[patternIndex]) {
            patternIndex++;
        }
    }
    
    return patternIndex === pattern.length;
};

// Paginate array
exports.paginate = (items, page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const paginatedItems = items.slice(offset, offset + limit);
    const totalPages = Math.ceil(items.length / limit);
    
    return {
        items: paginatedItems,
        currentPage: page,
        totalPages,
        totalItems: items.length,
        hasNext: page < totalPages,
        hasPrev: page > 1
    };
};

module.exports = exports;
