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
        features: ['properties.overflow-x'],
      },
      browserslist: 'firefox 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-x: overlay;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'types.overflow.overlay',
        '"overlay" value for overflow',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow-x: overlay;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.overflow-x.overlay',
        '"overlay" value specified as overflow-x',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-x',
      ),
    },
  ],
});
