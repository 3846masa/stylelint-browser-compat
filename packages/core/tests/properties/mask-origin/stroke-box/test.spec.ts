import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 119' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-origin: stroke-box(1px);
        }
      `,
      column: 16,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-origin.stroke-box',
        '"stroke-box()" function specified as mask-origin',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
  ],
});
