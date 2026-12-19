import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.mask-clip'] }, browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-clip: padding(1px);
        }
      `,
      column: 14,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-clip.padding',
        '"padding()" function specified as mask-clip',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-clip',
      ),
    },
  ],
});
