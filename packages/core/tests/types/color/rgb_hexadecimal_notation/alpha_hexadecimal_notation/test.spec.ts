/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.color.rgb.alpha_parameter'],
      },
      browserslist: 'chrome 61',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          color: #0066FFAA;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'types.color.rgb_hexadecimal_notation.alpha_hexadecimal_notation',
        'RGBA hexadecimal notation',
        'Chrome 61',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/hex-color',
      ),
    },
    {
      code: stripIndent`
        #id {
          color: #06FA;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'types.color.rgb_hexadecimal_notation.alpha_hexadecimal_notation',
        'RGBA hexadecimal notation',
        'Chrome 61',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/hex-color',
      ),
    },
  ],
});
