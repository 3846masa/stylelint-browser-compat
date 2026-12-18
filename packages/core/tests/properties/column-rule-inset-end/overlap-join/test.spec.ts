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
        features: ['properties.column-rule-inset-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-inset-end: overlap-join;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.column-rule-inset-end.overlap-join',
        '"overlap-join" value specified as column-rule-inset-end',
        'IE 8',
        '',
      ),
    },
  ],
});
