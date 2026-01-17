// Image lazy loading with progressive blur effect

export function lazyLoadImage(img, src, placeholder = null) {
    // Create a temporary image to load the actual source
    const tempImg = new Image();

    // Add blur effect while loading
    if (placeholder) {
        img.src = placeholder;
        img.style.filter = 'blur(20px)';
        img.style.transform = 'scale(1.1)';
    }

    tempImg.onload = () => {
        img.src = src;
        img.style.filter = 'blur(0)';
        img.style.transform = 'scale(1)';
        img.style.transition = 'filter 0.5s ease, transform 0.5s ease';
    };

    tempImg.onerror = () => {
        // Fallback to placeholder or default image
        img.src = placeholder || '/images/placeholder.jpg';
        img.style.filter = 'blur(0)';
    };

    tempImg.src = src;
}

export function setupIntersectionObserver(callback) {
    const options = {
        root: null,
        rootMargin: '50px',
        threshold: 0.01
    };

    return new IntersectionObserver(callback, options);
}

export function preloadImages(imagePaths) {
    return Promise.all(
        imagePaths.map(path => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(path);
                img.onerror = () => reject(path);
                img.src = path;
            });
        })
    );
}
