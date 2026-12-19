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
        features: ['properties.rule-inset-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule-inset-start: overlap-join;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.rule-inset-start.overlap-join',
        '"overlap-join" value specified as rule-inset-start',
        'IE 8',
        '',
      ),
    },
  ],
});
