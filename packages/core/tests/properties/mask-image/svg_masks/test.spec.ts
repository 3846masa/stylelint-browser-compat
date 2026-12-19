/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.mask-image'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-image: url(mask.svg);
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.mask-image.svg_masks',
        'SVG masks',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image',
      ),
    },
  ],
});
