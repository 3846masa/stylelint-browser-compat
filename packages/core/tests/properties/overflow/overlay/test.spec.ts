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
        features: ['properties.overflow'],
      },
      browserslist: 'firefox 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow: overlay;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 20,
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
          overflow: overlay;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.overflow.overlay',
        '"overlay" value specified as overflow',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
  ],
});
