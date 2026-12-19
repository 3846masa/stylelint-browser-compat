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
        features: ['properties.overflow-inline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-inline: clip;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'types.overflow.clip',
        '"clip" value for overflow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow-inline: clip;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.overflow-inline.clip',
        '"clip" value specified as overflow-inline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline',
      ),
    },
  ],
});
