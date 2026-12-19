import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space: pre-line;
        }
      `,
      column: 16,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.white-space.pre-line',
        '"pre-line" value specified as white-space',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
