import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-size-adjust'] }, browserslist: 'chrome 53' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-size-adjust: percentages(1px);
        }
      `,
      column: 21,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-size-adjust.percentages',
        '"percentages()" function specified as text-size-adjust',
        'Chrome 53',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust',
      ),
    },
  ],
});
