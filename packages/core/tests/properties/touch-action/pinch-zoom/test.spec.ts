import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 55' }],
  reject: [
    {
      code: stripIndent`
        #id {
          touch-action: pinch-zoom;
        }
      `,
      column: 17,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.touch-action.pinch-zoom',
        '"pinch-zoom" value specified as touch-action',
        'Chrome 55',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action',
      ),
    },
  ],
});
