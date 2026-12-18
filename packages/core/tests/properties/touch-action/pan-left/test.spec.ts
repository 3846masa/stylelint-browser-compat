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
          touch-action: pan-left;
        }
      `,
      column: 17,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.touch-action.pan-left',
        '"pan-left" value specified as touch-action',
        'Chrome 54',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action',
      ),
    },
  ],
});
