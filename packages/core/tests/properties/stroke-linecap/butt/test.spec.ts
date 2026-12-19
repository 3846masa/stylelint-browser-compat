import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.stroke-linecap'] }, browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          stroke-linecap: butt(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.stroke-linecap.butt',
        '"butt()" function specified as stroke-linecap',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap',
      ),
    },
  ],
});
