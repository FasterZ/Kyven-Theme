(() => {
    'use strict';

    const form = document.getElementById('theme-editor');
    const stage = document.getElementById('preview-stage');
    const frame = document.getElementById('panel-preview');
    const previewRoot = document.getElementById('editor-preview');
    if (!form || !stage || !frame || !previewRoot) return;

    const defaultsElement = document.getElementById('theme-editor-defaults');
    let defaults = {};
    try {
        defaults = JSON.parse(defaultsElement?.textContent || '{}');
    } catch (error) {
        console.error('Kyven theme editor could not read its saved theme.', error);
    }

    const imageKeys = ['logo', 'icon', 'wallpaper'];
    const allowedImageTypes = ['image/png', 'image/jpeg', 'image/webp'];
    const imageUrls = Object.create(null);
    const deviceSizes = {
        tablet: { width: 820, height: 1180 },
        mobile: { width: 390, height: 844 },
    };
    const saveStatus = document.getElementById('save-status');
    const inlineError = document.getElementById('editor-inline-error');
    const previewStatus = document.getElementById('preview-status');
    const fullscreenButton = document.getElementById('preview-fullscreen');
    const previewCaption = document.getElementById('preview-caption');
    let activeDevice = 'desktop';
    let activePage = 'dashboard';
    let frameReady = false;
    let isSubmitting = false;
    let pendingFrame = 0;
    let frameTimeout = 0;

    const inputFor = (name) => form.querySelector(`[name="${name}"]`);

    function setInlineError(message) {
        if (!inlineError) return;
        inlineError.textContent = message;
        inlineError.hidden = !message;
    }

    function formSnapshot() {
        return JSON.stringify([...form.querySelectorAll('input[name], textarea[name], select[name]')]
            .filter((input) => input.name !== '_token')
            .map((input) => {
                const { name, type } = input;
                if (type === 'file') {
                    const file = input.files?.[0];
                    return [name, file ? [file.name, file.size, file.lastModified] : null];
                }
                if (type === 'checkbox' || type === 'radio') return [name, type, input.value, input.checked];
                return [name, input.value];
            }));
    }

    const savedSnapshot = formSnapshot();

    function updateDirtyState() {
        const dirty = !isSubmitting && formSnapshot() !== savedSnapshot;
        form.dataset.dirty = String(dirty);
        if (saveStatus && !isSubmitting) {
            if (dirty) saveStatus.textContent = 'Unsaved changes';
            else if (form.dataset.validationErrors === 'true') saveStatus.textContent = 'Review validation errors';
            else if (document.getElementById('theme-saved-alert')) saveStatus.textContent = 'Saved just now';
            else saveStatus.textContent = 'Saved theme';
        }
        if (previewCaption) {
            previewCaption.textContent = dirty
                ? 'Live demo · unsaved changes appear here'
                : 'Illustrative demo · controls are not connected';
        }
    }

    function readTheme() {
        const theme = { ...defaults };
        form.querySelectorAll('input[name], textarea[name], select[name]').forEach((input) => {
            const { name, type } = input;
            if (!name || name === '_token' || name === 'action' || name.startsWith('remove_') || imageKeys.includes(name) || type === 'file') return;

            if (type === 'radio') {
                if (input.checked) theme[name] = input.value;
            } else if (type === 'checkbox') {
                theme[name] = input.checked;
            } else if (type === 'number') {
                const value = Number(input.value);
                theme[name] = input.value !== '' && Number.isFinite(value) ? value : (defaults[name] ?? 0);
            } else {
                theme[name] = input.value;
            }
        });

        imageKeys.forEach((key) => {
            const fileInput = inputFor(key);
            const removeInput = inputFor(`remove_${key}`);
            if (fileInput?.files?.[0] && imageUrls[key]) {
                theme[key] = imageUrls[key];
            } else if (removeInput?.checked) {
                theme[key] = key === 'logo' ? '/assets/kyven_cube_logo.png' : '';
            } else {
                theme[key] = typeof defaults[key] === 'string' ? defaults[key] : '';
            }
        });

        return theme;
    }

    function setPreviewState(state, message = '') {
        if (!previewStatus) return;
        const ready = state === 'ready';
        previewStatus.hidden = ready;
        previewStatus.dataset.state = state;
        previewStatus.textContent = message;
        frame.setAttribute('aria-busy', String(!ready));
    }

    function sendTheme() {
        if (!frameReady || !frame.contentWindow) return;
        try {
            frame.contentWindow.postMessage({ type: 'panel-theme-preview', theme: readTheme() }, window.location.origin);
        } catch (error) {
            console.warn('Kyven could not update the live theme preview.', error);
            setPreviewState('error', 'Preview did not accept the latest settings. Reload the preview to try again.');
        }
    }

    function queueThemeUpdate() {
        window.cancelAnimationFrame(pendingFrame);
        pendingFrame = window.requestAnimationFrame(() => {
            sendTheme();
            updateDirtyState();
        });
    }

    function updateImagePreview(key) {
        const fileInput = inputFor(key);
        const removeInput = inputFor(`remove_${key}`);
        const image = form.querySelector(`[data-preview-image="${key}"]`);
        if (!image) return;

        const file = fileInput?.files?.[0];
        if (file) {
            let error = '';
            if (!allowedImageTypes.includes(file.type)) error = 'Choose a PNG, JPG, or WebP image.';
            else if (file.size > 5 * 1024 * 1024) error = 'Images must be 5 MB or smaller.';
            fileInput.setCustomValidity(error);
            if (error) {
                setInlineError(error);
                fileInput.value = '';
            } else {
                setInlineError('');
                if (imageUrls[key]) URL.revokeObjectURL(imageUrls[key]);
                imageUrls[key] = URL.createObjectURL(file);
                if (removeInput) removeInput.checked = false;
                image.src = imageUrls[key];
                image.hidden = false;
                return;
            }
        }
        if (fileInput) fileInput.setCustomValidity('');

        if (imageUrls[key]) {
            URL.revokeObjectURL(imageUrls[key]);
            delete imageUrls[key];
        }

        const value = removeInput?.checked
            ? (key === 'logo' ? '/assets/kyven_cube_logo.png' : '')
            : (typeof defaults[key] === 'string' ? defaults[key] : '');
        if (value) {
            image.src = value;
            image.hidden = false;
        } else {
            image.removeAttribute('src');
            image.hidden = true;
        }
    }

    function setActiveSection(sectionName) {
        const sections = [...form.querySelectorAll('[data-section]')];
        const buttons = [...document.querySelectorAll('.editor-rail [data-tab]')];
        if (!sections.some((section) => section.dataset.section === sectionName)) return;

        sections.forEach((section) => {
            section.hidden = section.dataset.section !== sectionName;
        });
        buttons.forEach((button) => {
            const selected = button.dataset.tab === sectionName;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', String(selected));
        });
    }

    function resizePreview() {
        const width = stage.clientWidth;
        const height = stage.clientHeight;
        if (width < 1 || height < 1) return;

        frame.style.display = 'block';
        frame.style.transformOrigin = 'top left';
        if (activeDevice === 'desktop') {
            frame.style.width = `${width}px`;
            frame.style.height = `${height}px`;
            frame.style.left = '0px';
            frame.style.top = '0px';
            frame.style.transform = 'none';
            return;
        }

        const size = deviceSizes[activeDevice] || deviceSizes.mobile;
        const scale = Math.min(width / size.width, height / size.height);
        frame.style.width = `${size.width}px`;
        frame.style.height = `${size.height}px`;
        frame.style.left = `${Math.max(0, (width - size.width * scale) / 2)}px`;
        frame.style.top = `${Math.max(0, (height - size.height * scale) / 2)}px`;
        frame.style.transform = `scale(${scale})`;
    }

    function setDevice(device) {
        if (!['desktop', 'tablet', 'mobile'].includes(device)) return;
        activeDevice = device;
        stage.dataset.device = device;
        document.querySelectorAll('.preview-toolbar [data-device]').forEach((button) => {
            const selected = button.dataset.device === device;
            button.setAttribute('aria-pressed', String(selected));
        });
        resizePreview();
    }

    function beginPageLoad() {
        frameReady = false;
        setPreviewState('loading', 'Loading preview…');
        window.clearTimeout(frameTimeout);
        frameTimeout = window.setTimeout(() => {
            if (!frameReady) setPreviewState('error', 'Preview is taking too long to load. Check the panel route and try again.');
        }, 12000);
    }

    function setPreviewPage(page) {
        if (!['dashboard', 'account', 'console'].includes(page)) return;
        activePage = page;
        document.querySelectorAll('.preview-pages [data-preview-path]').forEach((button) => {
            const selected = button.dataset.previewPath === page;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-current', selected ? 'page' : 'false');
        });

        const base = frame.dataset.previewUrl || frame.src;
        const url = new URL(base, window.location.href);
        if (url.origin !== window.location.origin) {
            setPreviewState('error', 'The preview route must stay on this panel origin.');
            return;
        }
        url.searchParams.set('page', page);
        const target = `${url.pathname}${url.search}${url.hash}`;
        const currentUrl = new URL(frame.src, window.location.href);
        const current = `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`;
        if (target !== current) {
            beginPageLoad();
            frame.src = target;
        } else if (frameReady) {
            sendTheme();
        } else {
            beginPageLoad();
        }
    }

    function updateFullscreenButton() {
        if (!fullscreenButton) return;
        const active = document.fullscreenElement === previewRoot;
        fullscreenButton.setAttribute('aria-pressed', String(active));
        fullscreenButton.innerHTML = active
            ? '<i class="fa fa-compress" aria-hidden="true"></i> Exit full screen'
            : '<i class="fa fa-expand" aria-hidden="true"></i> Full screen';
    }

    async function toggleFullscreen() {
        try {
            if (document.fullscreenElement === previewRoot) {
                await document.exitFullscreen();
            } else if (previewRoot.requestFullscreen) {
                await previewRoot.requestFullscreen();
            } else {
                setPreviewState('error', 'Full-screen preview is not supported by this browser. Use Open panel to view it in a new tab.');
            }
        } catch (error) {
            console.warn('Kyven could not enter full-screen preview.', error);
            setPreviewState('error', 'Full-screen mode was blocked. Allow full-screen access or open the panel in a new tab.');
        }
    }

    document.querySelectorAll('.editor-rail [data-tab]').forEach((button) => {
        button.addEventListener('click', () => setActiveSection(button.dataset.tab));
    });
    document.querySelectorAll('.preview-toolbar [data-device]').forEach((button) => {
        button.addEventListener('click', () => setDevice(button.dataset.device));
    });
    document.querySelectorAll('.preview-pages [data-preview-path]').forEach((button) => {
        button.addEventListener('click', () => setPreviewPage(button.dataset.previewPath));
    });
    fullscreenButton?.addEventListener('click', () => void toggleFullscreen());

    form.addEventListener('input', (event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement && target.type === 'color') {
            const label = target.closest('div')?.querySelector('small');
            if (label) label.textContent = target.value;
        }
        queueThemeUpdate();
    });

    form.addEventListener('change', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) {
            queueThemeUpdate();
            return;
        }

        if (target.type === 'file' && imageKeys.includes(target.name)) {
            updateImagePreview(target.name);
        } else if (target.name.startsWith('remove_')) {
            const key = target.name.slice('remove_'.length);
            if (target.checked) {
                const fileInput = inputFor(key);
                if (fileInput) fileInput.value = '';
            }
            updateImagePreview(key);
        }
        queueThemeUpdate();
    });

    form.addEventListener('submit', (event) => {
        const submitter = event.submitter;
        const restoring = submitter?.name === 'action' && submitter.value === 'reset';
        if (restoring && !window.confirm('Restore all theme defaults? This will replace the saved theme settings.')) {
            event.preventDefault();
            return;
        }
        isSubmitting = true;
        if (saveStatus) saveStatus.textContent = restoring ? 'Restoring defaults…' : 'Saving…';
    });

    frame.addEventListener('load', () => {
        frameReady = true;
        window.clearTimeout(frameTimeout);
        setPreviewState('ready');
        resizePreview();
        sendTheme();
    });
    frame.addEventListener('error', () => {
        frameReady = false;
        window.clearTimeout(frameTimeout);
        setPreviewState('error', 'The preview page could not be loaded. Check the route and reload this page.');
    });
    window.addEventListener('message', (event) => {
        if (event.origin !== window.location.origin || event.source !== frame.contentWindow) return;
        if (event.data?.type === 'panel-theme-ready') {
            frameReady = true;
            window.clearTimeout(frameTimeout);
            setPreviewState('ready');
            sendTheme();
        } else if (event.data?.type === 'panel-theme-error') {
            setPreviewState('error', 'The preview page loaded, but its theme could not be rendered. Reload the preview to try again.');
        }
    });
    document.addEventListener('fullscreenchange', () => {
        updateFullscreenButton();
        window.requestAnimationFrame(resizePreview);
    });

    if ('ResizeObserver' in window) {
        new ResizeObserver(resizePreview).observe(stage);
    } else {
        window.addEventListener('resize', resizePreview, { passive: true });
    }

    window.addEventListener('beforeunload', (event) => {
        if (form.dataset.dirty === 'true' && !isSubmitting) {
            event.preventDefault();
            event.returnValue = '';
        }
    });
    window.addEventListener('pagehide', () => {
        Object.values(imageUrls).forEach((url) => URL.revokeObjectURL(url));
        window.clearTimeout(frameTimeout);
    });

    setActiveSection('branding');
    setDevice('desktop');
    imageKeys.forEach(updateImagePreview);
    const initialPage = new URL(frame.src, window.location.href).searchParams.get('page');
    if (initialPage && ['dashboard', 'account', 'console'].includes(initialPage)) activePage = initialPage;
    document.querySelectorAll('.preview-pages [data-preview-path]').forEach((button) => {
        const selected = button.dataset.previewPath === activePage;
        button.classList.toggle('active', selected);
        button.setAttribute('aria-current', selected ? 'page' : 'false');
    });
    beginPageLoad();
    resizePreview();
    if (frame.contentDocument?.readyState === 'complete') {
        frameReady = true;
        window.clearTimeout(frameTimeout);
        setPreviewState('ready');
        sendTheme();
    }
    updateDirtyState();
    updateFullscreenButton();
})();
