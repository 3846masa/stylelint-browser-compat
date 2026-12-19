/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 50',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          clip-path: stroke-box;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.clip-path.stroke-box',
        '"stroke-box" value specified as clip-path',
        'Firefox 50',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
  ],
});
