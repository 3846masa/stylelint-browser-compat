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
        #id { background-repeat: repeat; }
      `,
      line: 1,
      column: 26,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-repeat.repeat',
        '"repeat" value specified as background-repeat',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
        '',
      ),
    },
  ],
});
