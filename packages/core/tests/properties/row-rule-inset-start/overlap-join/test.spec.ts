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
        features: ['properties.row-rule-inset-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-inset-start: overlap-join;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.row-rule-inset-start.overlap-join',
        '"overlap-join" value specified as row-rule-inset-start',
        'IE 8',
        '',
      ),
    },
  ],
});
