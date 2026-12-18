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
        features: ['properties.background-position-y'],
      },
      browserslist: 'firefox 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-position-y: bottom;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-position-y.bottom',
        '"bottom" value specified as background-position-y',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-y',
      ),
    },
  ],
});
