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
        features: ['properties', 'properties.background-attachment'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-attachment: scroll; }
      `,
      line: 1,
      column: 30,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'properties.background-attachment.scroll',
        '"scroll" value specified as background-attachment',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-attachment',
        '',
      ),
    },
  ],
});
