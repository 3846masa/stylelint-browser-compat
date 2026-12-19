import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 54' }],
  reject: [
    {
      code: stripIndent`
        #id {
          touch-action: pan-right;
        }
      `,
      column: 17,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.touch-action.pan-right',
        '"pan-right" value specified as touch-action',
        'Chrome 54',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action',
      ),
    },
  ],
});
