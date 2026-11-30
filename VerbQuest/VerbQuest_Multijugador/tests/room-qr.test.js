'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { createQr } = require('../public/room-qr.js');
const qrcode = require('../public/vendor/qrcode.js');

const invite =
    'https://verbquest.example/?room=ABC234';

test('QR: generates a valid GIF data URL', () => {
    const result = createQr(invite, qrcode);

    assert.match(result, /^data:image\/gif;base64,/);

    const bytes = Buffer.from(
        result.split(',')[1],
        'base64'
    );

    assert.match(
        bytes.subarray(0, 6).toString(),
        /^GIF8[79]a$/
    );

    assert.ok(bytes.length > 100);
});

test('QR: same invitation generates the same image', () => {
    assert.equal(
        createQr(invite, qrcode),
        createQr(invite, qrcode)
    );
});

test('QR: different rooms generate different images', () => {
    assert.notEqual(
        createQr(invite, qrcode),
        createQr(
            'https://verbquest.example/?room=XYZ789',
            qrcode
        )
    );
});

test('QR: rejects missing and malformed room codes', () => {
    for (const url of [
        'https://verbquest.example/',
        'https://verbquest.example/?room=123',
        'https://verbquest.example/?room=ABC001'
    ]) {
        assert.throws(
            () => createQr(url, qrcode),
            /Invalid room code/
        );
    }
});

test('QR: rejects unsupported protocols', () => {
    assert.throws(
        () => createQr(
            'ftp://verbquest.example/?room=ABC234',
            qrcode
        ),
        /Invalid invitation protocol/
    );
});

test('QR: strips tokens, credentials and extra parameters', () => {
    let encoded;

    const factory = () => ({
        addData(value) {
            encoded = value;
        },
        make() {},
        createDataURL() {
            return 'data:image/gif;base64,test';
        }
    });

    createQr(
        'https://user:secret@verbquest.example/?room=ABC234&token=private#admin',
        factory
    );

    assert.equal(encoded, invite);
});

test('QR: handles unavailable generator', () => {
    assert.throws(
        () => createQr(invite, undefined),
        /QR generator unavailable/
    );
});

