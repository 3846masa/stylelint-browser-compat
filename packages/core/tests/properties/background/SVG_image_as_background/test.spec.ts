/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.background'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background: url(image.svg);
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.background.SVG_image_as_background',
        'SVG image as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: url(image.svg);
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.background-image.svg_images',
        'SVG image as background-image',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
      ),
    },
  ],
});
