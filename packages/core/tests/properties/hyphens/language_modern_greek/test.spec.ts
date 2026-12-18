/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.hyphens'] }, browserslist: 'firefox 30' }],
  reject: [
    {
      code: stripIndent`
        :lang(el) {
          hyphens: auto;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.hyphens.language_modern_greek',
        'Hyphenation dictionary for "el"',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
  ],
});
