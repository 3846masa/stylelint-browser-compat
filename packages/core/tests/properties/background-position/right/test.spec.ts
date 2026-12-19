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
        features: ['properties', 'properties.background-position'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-position: right; }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 33,
      message: messages.rejected(
        'properties.background-position.right',
        '"right" value specified as background-position',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
        '',
      ),
    },
  ],
});
