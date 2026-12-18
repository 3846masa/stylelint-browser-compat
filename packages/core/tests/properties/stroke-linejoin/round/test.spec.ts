import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.stroke-linejoin'] }, browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          stroke-linejoin: round;
        }
      `,
      column: 20,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.stroke-linejoin.round',
        '"round" value specified as stroke-linejoin',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin',
      ),
    },
  ],
});
