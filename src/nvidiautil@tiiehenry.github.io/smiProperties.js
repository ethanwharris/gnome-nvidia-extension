/* SPDX-License-Identifier: GPL-3.0-or-later */
/* SPDX-FileCopyrightText: Contributors to the gnome-nvidia-extension project. */

/* exported UtilisationProperty PowerProperty TemperatureProperty MemoryProperty FanProperty */
'use strict';

const ExtensionUtils = imports.misc.extensionUtils;
const Me = ExtensionUtils.getCurrentExtension();

const Property = Me.imports.property;
const Formatter = Me.imports.formatter;
const GIcons = Me.imports.gIcons;

const FIELDS = ['utilization.gpu', 'temperature.gpu', 'memory.used', 'memory.total', 'fan.speed', 'power.draw'];

function getFieldIndex(fieldName) {
    return FIELDS.indexOf(fieldName);
}

var UtilisationProperty = class extends Property.Property {
    constructor(gpuCount, processor) {
        super(processor, 'Utilisation', 'utilization.gpu,', GIcons.Icon.Card.get(),
            new Formatter.PercentFormatter(), gpuCount);
    }

    parse(gpuLines) {
        let idx = getFieldIndex('utilization.gpu');
        let values = gpuLines.map(gpu => gpu[idx]);
        return this._formatter.format(values);
    }
};

var PowerProperty = class extends Property.Property {
    constructor(gpuCount, processor) {
        super(processor, 'Power Usage (W)', 'power.draw,', GIcons.Icon.Power.get(),
            new Formatter.PowerFormatter(), gpuCount);
    }

    parse(gpuLines) {
        let idx = getFieldIndex('power.draw');
        let values = gpuLines.map(gpu => gpu[idx]);
        return this._formatter.format(values);
    }
};

var TemperatureProperty = class extends Property.Property {
    constructor(gpuCount, processor) {
        super(processor, 'Temperature', 'temperature.gpu,', GIcons.Icon.Temp.get(),
            new Formatter.TempFormatter(Formatter.CENTIGRADE), gpuCount);
    }

    setUnit(unit) {
        this._formatter.setUnit(unit);
    }

    parse(gpuLines) {
        let idx = getFieldIndex('temperature.gpu');
        let values = gpuLines.map(gpu => gpu[idx]);
        return this._formatter.format(values);
    }
};

var MemoryProperty = class extends Property.Property {
    constructor(gpuCount, processor) {
        super(processor, 'Memory Usage', 'memory.used,memory.total,', GIcons.Icon.RAM.get(),
            new Formatter.MemoryFormatter(), gpuCount);
    }

    parse(gpuLines) {
        let usedIdx = getFieldIndex('memory.used');
        let totalIdx = getFieldIndex('memory.total');
        let values = [];
        for (let gpu of gpuLines) {
            values.push(gpu[usedIdx], gpu[totalIdx]);
        }
        return this._formatter.format(values);
    }
};

var FanProperty = class extends Property.Property {
    constructor(gpuCount, processor) {
        super(processor, 'Fan Speed', 'fan.speed,', GIcons.Icon.Fan.get(),
            new Formatter.PercentFormatter(), gpuCount);
    }

    parse(gpuLines) {
        let idx = getFieldIndex('fan.speed');
        let values = gpuLines.map(gpu => gpu[idx]);
        return this._formatter.format(values);
    }
};