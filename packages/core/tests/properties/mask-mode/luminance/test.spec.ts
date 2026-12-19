import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.mask-mode'] }, browserslist: 'chrome 119' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-mode: luminance(1px);
        }
      `,
      column: 14,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-mode.luminance',
        '"luminance()" function specified as mask-mode',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-mode',
      ),
    },
  ],
});
