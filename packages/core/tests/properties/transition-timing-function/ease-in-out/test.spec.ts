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
        features: ['properties.transition-timing-function'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-in-out;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 42,
      message: messages.rejected(
        'properties.transition-timing-function.ease-in-out',
        '"ease-in-out" value specified as transition-timing-function',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
  ],
});
