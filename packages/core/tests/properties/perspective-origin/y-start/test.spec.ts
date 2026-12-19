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
        features: ['properties.perspective-origin'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          perspective-origin: y-start;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.perspective-origin.y-start',
        '"y-start" value specified as perspective-origin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective-origin',
      ),
    },
  ],
});
