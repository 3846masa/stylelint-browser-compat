import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.mask-type'] }, browserslist: 'chrome 23' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-type: luminance(1px);
        }
      `,
      column: 14,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-type.luminance',
        '"luminance()" function specified as mask-type',
        'Chrome 23',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-type',
      ),
    },
  ],
});
