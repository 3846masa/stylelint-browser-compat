/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 111' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-block: overlay;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'types.overflow.overlay',
        '"overlay" value for overflow',
        'Firefox 111',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow-block: overlay;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.overflow-block.overlay',
        '"overlay" value specified as overflow-block',
        'Firefox 111',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-block',
      ),
    },
  ],
});
