/* SPDX-License-Identifier: GPL-3.0-or-later */
/* SPDX-FileCopyrightText: Contributors to the gnome-nvidia-extension project. */

/* exported CENTIGRADE FAHRENHEIT PercentFormatter PowerFormatter MemoryFormatter TempFormatter */
'use strict';

var CENTIGRADE = 0;
var FAHRENHEIT = 1;

class _Formatter {
    constructor(name) {
        this._name = name;
    }

    format(values) {
        let parsed = [];
        for (let i = 0; i < values.length; i++) {
            let stringValue = values[i].replace(/[^0-9.]/g, '');
            parsed.push(parseFloat(stringValue));
            if (stringValue === '' || isNaN(parsed[i]) || !isFinite(parsed[i]))
                return ['ERR'];
        }
        let result = this._format(parsed);
        if (typeof result === 'string')
            return [result];
        return result;
    }

    _format(values) {
        return values;
    }
}

var PercentFormatter = class extends _Formatter {
    _format(values) {
        return values.map(v => `${v}%`);
    }
};

var PowerFormatter = class extends _Formatter {
    constructor() {
        super('PowerFormatter');
    }

    _format(values) {
        return values.map(v => `${Math.floor(v)}W`);
    }
};

var MemoryFormatter = class extends _Formatter {
    constructor() {
        super('MemoryFormatter');
    }

    _format(values) {
        let results = [];
        for (let i = 0; i < values.length; i += 2) {
            let mem_usage = Math.floor((values[i] / values[i + 1]) * 100);
            results.push(`${mem_usage}%`);
        }
        return results;
    }
};

var TempFormatter = class extends _Formatter {
    constructor(unit) {
        super('TempFormatter');
        this.currentUnit = unit;
    }

    setUnit(unit) {
        this.currentUnit = unit;
    }

    _format(values) {
        return values.map(v => {
            if (this.currentUnit === CENTIGRADE)
                return `${v}\xB0C`;
            else if (this.currentUnit === FAHRENHEIT)
                return `${Math.floor(v * 9 / 5 + 32)}\xB0F`;
        });
    }
};
