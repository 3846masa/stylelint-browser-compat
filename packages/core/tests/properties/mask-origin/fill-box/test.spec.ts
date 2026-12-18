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
          mask-origin: fill-box(1px);
        }
      `,
      column: 16,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-origin.fill-box',
        '"fill-box()" function specified as mask-origin',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
  ],
});
