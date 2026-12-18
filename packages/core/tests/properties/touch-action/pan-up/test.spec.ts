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
          touch-action: pan-up;
        }
      `,
      column: 17,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.touch-action.pan-up',
        '"pan-up" value specified as touch-action',
        'Chrome 54',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action',
      ),
    },
  ],
});
