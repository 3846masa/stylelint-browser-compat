import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 115' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-path: url;
        }
      `,
      column: 16,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.offset-path.url',
        '"url" value specified as offset-path',
        'Chrome 115',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
  ],
});
