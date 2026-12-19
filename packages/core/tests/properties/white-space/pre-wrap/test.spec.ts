import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 7' }],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space: pre-wrap;
        }
      `,
      column: 16,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.white-space.pre-wrap',
        '"pre-wrap" value specified as white-space',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
