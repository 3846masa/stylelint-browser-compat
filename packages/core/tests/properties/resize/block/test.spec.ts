import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 117' }],
  reject: [
    {
      code: stripIndent`
        #id {
          resize: block;
        }
      `,
      column: 11,
      endColumn: 16,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.resize.block',
        '"block" value specified as resize',
        'Chrome 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize',
      ),
    },
  ],
});
