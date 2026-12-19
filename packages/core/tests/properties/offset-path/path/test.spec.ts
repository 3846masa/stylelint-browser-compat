import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 63' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-path: path;
        }
      `,
      column: 16,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.offset-path.path',
        '"path" value specified as offset-path',
        'Chrome 63',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
  ],
});
