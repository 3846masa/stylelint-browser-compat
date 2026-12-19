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
        features: ['properties.pointer-events'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          pointer-events: visibleStroke;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.pointer-events.visibleStroke',
        '"visibleStroke" value specified as pointer-events',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events',
      ),
    },
  ],
});
