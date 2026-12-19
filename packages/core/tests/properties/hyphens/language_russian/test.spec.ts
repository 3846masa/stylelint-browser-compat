/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.hyphens'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        :lang(ru) {
          hyphens: auto;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.hyphens.auto',
        '"auto" value specified as hyphens',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
    {
      code: stripIndent`
        :lang(ru) {
          hyphens: auto;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.hyphens.language_russian',
        'Hyphenation dictionary for "ru"',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
  ],
});
