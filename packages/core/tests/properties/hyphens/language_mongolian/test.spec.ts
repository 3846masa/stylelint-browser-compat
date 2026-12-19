/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.hyphens'] }, browserslist: 'safari 6.1' }],
  reject: [
    {
      code: stripIndent`
        :lang(mn) {
          hyphens: auto;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.hyphens.language_cyrillic_mongolian',
        'Hyphenation dictionary for "mn"',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
    {
      code: stripIndent`
        :lang(mn) {
          hyphens: auto;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.hyphens.language_mongolian',
        'Hyphenation dictionary for "mn"',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
  ],
});
