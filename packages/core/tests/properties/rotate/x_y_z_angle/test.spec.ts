/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.rotate'] }, browserslist: 'ie 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          rotate: x 45deg;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.rotate.x_y_z_angle',
        'x, y, or z axis name plus angle value for rotate',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate',
      ),
    },
  ],
});
