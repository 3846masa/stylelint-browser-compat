/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.mix-blend-mode'] }, browserslist: 'safari 9' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          mix-blend-mode: multiply;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.mix-blend-mode.svg_elements',
        '"mix-blend-mode" on SVG elements',
        'Safari 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode',
      ),
    },
  ],
});
