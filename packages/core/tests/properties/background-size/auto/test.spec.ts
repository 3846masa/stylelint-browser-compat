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
        features: ['properties', 'properties.background-size'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-size: auto; }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'properties.background-size.auto',
        '"auto" value specified as background-size',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-size',
        '',
      ),
    },
  ],
});
