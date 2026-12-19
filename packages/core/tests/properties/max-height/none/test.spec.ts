import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 17' }],
  reject: [
    {
      code: stripIndent`
        #id {
          max-height: none;
        }
      `,
      column: 15,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-height.none',
        '"none" value specified as max-height',
        'Chrome 17',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height',
      ),
    },
  ],
});
