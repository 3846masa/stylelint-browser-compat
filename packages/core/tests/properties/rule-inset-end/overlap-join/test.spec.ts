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
        features: ['properties.rule-inset-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule-inset-end: overlap-join;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.rule-inset-end.overlap-join',
        '"overlap-join" value specified as rule-inset-end',
        'IE 8',
        '',
      ),
    },
  ],
});
