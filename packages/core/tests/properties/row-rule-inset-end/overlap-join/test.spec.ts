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
        features: ['properties.row-rule-inset-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-inset-end: overlap-join;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.row-rule-inset-end.overlap-join',
        '"overlap-join" value specified as row-rule-inset-end',
        'IE 8',
        '',
      ),
    },
  ],
});
