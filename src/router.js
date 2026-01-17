// Simple hash-based router for SPA navigation

class Router {
    constructor() {
        this.routes = {};
        this.currentPage = null;

        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    // Register a route
    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    // Navigate to a route
    navigate(path) {
        window.location.hash = path;
    }

    // Handle route changes
    async handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const app = document.getElementById('app');

        // Add fade out effect
        app.style.opacity = '0';

        await new Promise(resolve => setTimeout(resolve, 200));

        // Parse route and params
        const [route, ...params] = hash.split('/').filter(Boolean);
        const routePath = route ? `/${route}` : '/';

        // Find matching route handler
        const handler = this.routes[routePath];

        if (handler) {
            // Clear current page
            app.innerHTML = '';

            // Render new page
            await handler(params);

            // Scroll to top
            window.scrollTo(0, 0);

            // Fade in
            app.style.opacity = '1';
        } else {
            // 404 - redirect to home
            this.navigate('/');
        }
    }

    // Get current route
    getCurrentRoute() {
        return window.location.hash.slice(1) || '/';
    }

    // Get route params
    getParams() {
        const hash = window.location.hash.slice(1);
        return hash.split('/').filter(Boolean).slice(1);
    }
}

export default new Router();
