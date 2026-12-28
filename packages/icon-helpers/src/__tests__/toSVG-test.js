/**
 * Copyright IBM Corp. 2018, 2023
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @jest-environment jsdom
 */

'use strict';

const defaultDescriptor = {
  name: 'default',
  size: '32',
  attrs: {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 32 32',
    width: '32',
    height: '32',
  },
  content: [
    {
      elem: 'path',
      attrs: {
        d: 'M12 11.03v4h-2v-4H8v6h4v4h2v-10h-2zm12.19 0H22l-3 4.39v-4.39h-2v10h2V18.3l.91-1.33L22 21.03h2.19l-2.99-5.62 2.99-4.38z',
      },
    },
    {
      elem: 'path',
      attrs: {
        d: 'M28 26H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2zM4 8v16h24V8z',
      },
    },
  ],
};

describe('toSVG', () => {
  let toSVG;

  beforeEach(() => {
    toSVG = require('../toSVG').default;
  });

  it('should convert a given descriptor to a valid DOM node', () => {
    expect(() => {
      const node = toSVG(defaultDescriptor);
      document.body.appendChild(node);
      node.parentNode.removeChild(node);
    }).not.toThrow();
  });

  it('should set the attributes computed by getAttributes on the root', () => {
    const node = toSVG(defaultDescriptor);

    expect(node.getAttribute('aria-hidden')).toBe('true');
    expect(node.getAttribute('focusable')).toBe('false');
    expect(node.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet');
    expect(node.getAttribute('viewBox')).toBe('0 0 32 32');
  });

  it('should derive viewBox from width and height when missing', () => {
    const node = toSVG({
      elem: 'svg',
      attrs: { width: '16', height: '16' },
      content: [],
    });

    expect(node.getAttribute('viewBox')).toBe('0 0 16 16');
  });

  it('should set role="img" and omit aria-hidden when aria-label is set', () => {
    const node = toSVG({
      elem: 'svg',
      attrs: { ...defaultDescriptor.attrs, 'aria-label': 'Icon label' },
      content: [],
    });

    expect(node.getAttribute('role')).toBe('img');
    expect(node.getAttribute('aria-label')).toBe('Icon label');
    expect(node.hasAttribute('aria-hidden')).toBe(false);
  });

  it('should copy attributes unchanged on non-svg elements', () => {
    const node = toSVG(defaultDescriptor.content[0]);

    expect(node.getAttribute('d')).toBe(defaultDescriptor.content[0].attrs.d);
    expect(node.hasAttribute('aria-hidden')).toBe(false);
  });
});
