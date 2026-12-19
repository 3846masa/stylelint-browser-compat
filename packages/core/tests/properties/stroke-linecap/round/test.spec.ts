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
          stroke-linecap: round;
        }
      `,
      column: 19,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.stroke-linecap.round',
        '"round" value specified as stroke-linecap',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap',
      ),
    },
  ],
});
