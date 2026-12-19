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
        features: ['properties.corner-left-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-left-shape: square;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.corner-left-shape.square',
        '"square" value specified as corner-left-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-left-shape',
      ),
    },
  ],
});
