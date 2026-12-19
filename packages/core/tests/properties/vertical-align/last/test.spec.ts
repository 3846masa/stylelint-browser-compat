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
        features: ['properties.vertical-align'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          vertical-align: last;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.vertical-align.last',
        '"last" value specified as vertical-align',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align',
      ),
    },
  ],
});
