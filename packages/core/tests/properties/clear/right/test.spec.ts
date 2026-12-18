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
        features: ['properties', 'properties.clear'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clear: right; }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'properties.clear.right',
        '"right" value specified as clear',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clear',
        '',
      ),
    },
  ],
});
