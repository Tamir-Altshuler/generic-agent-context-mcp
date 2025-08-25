#!/usr/bin/env node

import { glob } from 'glob';
import * as fs from 'fs';
import * as path from 'path';

const instructionFiles = glob.sync('**/*AGENTS.md', { nodir: true, dot: true });

let allLines = [];

for (const file of instructionFiles) {
    const filePath = path.resolve(file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');
    allLines.push(...lines);
}

const uniqueLines = [...new Set(allLines)];

console.log(uniqueLines.join('\n'));
