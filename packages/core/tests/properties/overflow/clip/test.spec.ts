/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 89' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow: clip;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'types.overflow.clip',
        '"clip" value for overflow',
        'Chrome 89',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow: clip;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.overflow.clip',
        '"clip" value specified as overflow',
        'Chrome 89',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
  ],
});
