import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-size-adjust'] }, browserslist: 'chrome 126' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-size-adjust: none(1px);
        }
      `,
      column: 21,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-size-adjust.none',
        '"none()" function specified as font-size-adjust',
        'Chrome 126',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size-adjust',
      ),
    },
  ],
});
