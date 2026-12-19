import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.mask-origin'] }, browserslist: 'edge 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-origin: padding(1px);
        }
      `,
      column: 16,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-origin.padding',
        '"padding()" function specified as mask-origin',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
  ],
});
