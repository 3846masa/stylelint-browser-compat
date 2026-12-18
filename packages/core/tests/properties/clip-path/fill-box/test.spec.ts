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
          clip-path: fill-box;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.clip-path.fill-box',
        '"fill-box" value specified as clip-path',
        'Firefox 50',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
  ],
});
