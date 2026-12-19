/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.text-transform'] }, browserslist: 'chrome 30' }],
  reject: [
    {
      code: stripIndent`
        :lang(tr) {
          text-transform: uppercase;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-transform.turkic_is',
        'Language-specific text-transform for "tr"',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
