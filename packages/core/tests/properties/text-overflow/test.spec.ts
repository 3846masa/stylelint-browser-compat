/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-overflow: clip;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.text-overflow',
        '"text-overflow" property',
        'Firefox 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-overflow: clip;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.text-overflow.clip',
        '"clip" value specified as text-overflow',
        'Firefox 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow',
      ),
    },
  ],
});
