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
        :lang(el) {
          text-transform: uppercase;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-transform.greek_accented_characters',
        'Language-specific text-transform for "el"',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
