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
        features: ['properties.corner-bottom-left-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-bottom-left-shape: square;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.corner-bottom-left-shape.square',
        '"square" value specified as corner-bottom-left-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-left-shape',
      ),
    },
  ],
});
