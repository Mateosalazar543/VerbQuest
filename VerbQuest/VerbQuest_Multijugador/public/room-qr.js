'use strict';

/* VerbQuest - QR room invitations */

((root) => {

    function createQr(inviteUrl, factory) {
        const url = new URL(inviteUrl);

        if (!['http:', 'https:'].includes(url.protocol)) {
            throw new Error('Invalid invitation protocol.');
        }

        const code = url.searchParams.get('room');

        if (!code || !/^[A-Z2-9]{6}$/.test(code)) {
            throw new Error('Invalid room code.');
        }

        // Include only the public invitation information.
        url.username = '';
        url.password = '';
        url.search = '';
        url.hash = '';

        url.searchParams.set('room', code);

        if (typeof factory !== 'function') {
            throw new Error('QR generator unavailable.');
        }

        const qr = factory(0, 'M');

        qr.addData(url.toString(), 'Byte');
        qr.make();

        // Six pixels per module and a four-module quiet zone.
        return qr.createDataURL(6, 24);
    }

    function render(inviteUrl, isHost) {
        const panel = document.getElementById('roomQrInvite');
        const image = document.getElementById('roomQrImage');
        const status = document.getElementById('roomQrStatus');

        if (!panel || !image || !status) return;

        panel.hidden = !isHost;

        if (!isHost) {
            image.removeAttribute('src');
            delete image.dataset.invite;
            return;
        }

        if (image.dataset.invite === inviteUrl) {
            return;
        }

        image.dataset.invite = inviteUrl;
        image.hidden = true;

        image.removeAttribute('src');
        status.hidden = true;
        status.textContent = '';

        try {
            image.src = createQr(inviteUrl, root.qrcode);
            image.hidden = false;

            const hostname = new URL(inviteUrl).hostname;

            if (['localhost', '127.0.0.1', '[::1]'].includes(hostname)) {
                status.textContent =
                    'Use the server network address to join from another device.';

                status.hidden = false;
            }

        } catch (error) {
            status.textContent =
                'QR unavailable. You can still join using the room code.';

            status.hidden = false;

            console.warn('VerbQuest QR:', error.message);
        }
    }

    const api = Object.freeze({
        createQr,
        render
    });

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    } else {
        root.VerbQuestRoomQR = api;
    }

})(globalThis);
