

// create slug
const slugify = (businessName) => {
    return businessName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
        .replace(/\s+/g, "-")         // Replace spaces with hyphens
        .replace(/-+/g, "-");         // Remove duplicate hyphens
};

module.exports = slugify;
