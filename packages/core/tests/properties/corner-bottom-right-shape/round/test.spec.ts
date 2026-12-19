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
        features: ['properties.corner-bottom-right-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-bottom-right-shape: round;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.corner-bottom-right-shape.round',
        '"round" value specified as corner-bottom-right-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-right-shape',
      ),
    },
  ],
});
