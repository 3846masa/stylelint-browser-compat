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
        features: ['properties.row-rule-inset'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-inset: overlap-join;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.row-rule-inset.overlap-join',
        '"overlap-join" value specified as row-rule-inset',
        'IE 8',
        '',
      ),
    },
  ],
});
