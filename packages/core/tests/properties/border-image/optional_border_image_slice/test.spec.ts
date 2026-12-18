/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.border-image'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image: url(image.png);
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.border-image.optional_border_image_slice',
        'optional border-image-slice in border-image',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image',
      ),
    },
  ],
});
