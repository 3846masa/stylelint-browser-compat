import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.touch-action'] }, browserslist: 'chrome 35' }],
  reject: [
    {
      code: stripIndent`
        #id {
          touch-action: manipulation(1px);
        }
      `,
      column: 17,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.touch-action.manipulation',
        '"manipulation()" function specified as touch-action',
        'Chrome 35',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action',
      ),
    },
  ],
});
