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
          mask-origin: view-box(1px);
        }
      `,
      column: 16,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-origin.view-box',
        '"view-box()" function specified as mask-origin',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
  ],
});
