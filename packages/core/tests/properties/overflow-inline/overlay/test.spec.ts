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
          overflow-inline: overlay;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 27,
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
          overflow-inline: overlay;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.overflow-inline.overlay',
        '"overlay" value specified as overflow-inline',
        'Firefox 111',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline',
      ),
    },
  ],
});
