/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.text-transform'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        :lang(de) {
          text-transform: uppercase;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-transform.uppercase_eszett',
        'Language-specific text-transform for "de"',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
