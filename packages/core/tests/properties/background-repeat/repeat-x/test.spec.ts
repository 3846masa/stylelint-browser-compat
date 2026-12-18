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
        features: ['properties', 'properties.background-repeat'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-repeat: repeat-x;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.background-repeat.repeat-x',
        '"repeat-x" value specified as background-repeat',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
        '',
      ),
    },
  ],
});
