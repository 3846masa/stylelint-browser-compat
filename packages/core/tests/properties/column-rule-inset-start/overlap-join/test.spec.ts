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
        features: ['properties.column-rule-inset-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-inset-start: overlap-join;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 40,
      message: messages.rejected(
        'properties.column-rule-inset-start.overlap-join',
        '"overlap-join" value specified as column-rule-inset-start',
        'IE 8',
        '',
      ),
    },
  ],
});
