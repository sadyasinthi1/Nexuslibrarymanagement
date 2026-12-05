import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BookStats,summarizeBooks} from '../src/BookStats.mjs';
test('empty collection has zero totals',()=>assert.deepEqual(summarizeBooks([]),{total:0,available:0,borrowed:0}));
test('counts available and borrowed books',()=>assert.deepEqual(summarizeBooks([{status:'Available'},{status:'Borrowed'},{status:'Available'}]),{total:3,available:2,borrowed:1}));
test('BookStats renders labels and count',()=>{const html=renderToStaticMarkup(React.createElement(BookStats,{books:[{status:'Borrowed'}]}));assert.match(html,/Total books<\/small><strong>1<\/strong>/);assert.match(html,/Available<\/small><strong>0<\/strong>/);assert.match(html,/Borrowed<\/small><strong>1<\/strong>/)});
