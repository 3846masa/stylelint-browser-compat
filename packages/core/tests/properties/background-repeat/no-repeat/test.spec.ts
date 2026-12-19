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
          background-repeat: no-repeat;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.background-repeat.no-repeat',
        '"no-repeat" value specified as background-repeat',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
        '',
      ),
    },
  ],
});
