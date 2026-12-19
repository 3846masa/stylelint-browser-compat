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
          mask-origin: border(1px);
        }
      `,
      column: 16,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-origin.border',
        '"border()" function specified as mask-origin',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
  ],
});
