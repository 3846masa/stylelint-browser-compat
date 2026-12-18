import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.forced-color-adjust'] }, browserslist: 'chrome 88' }],
  reject: [
    {
      code: stripIndent`
        #id {
          forced-color-adjust: none(1px);
        }
      `,
      column: 24,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.forced-color-adjust.none',
        '"none()" function specified as forced-color-adjust',
        'Chrome 88',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/forced-color-adjust',
      ),
    },
  ],
});
