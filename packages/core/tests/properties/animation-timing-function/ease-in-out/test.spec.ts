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
        features: ['properties.animation-timing-function'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-timing-function: ease-in-out;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 41,
      message: messages.rejected(
        'properties.animation-timing-function.ease-in-out',
        '"ease-in-out" value specified as animation-timing-function',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timing-function',
      ),
    },
  ],
});
