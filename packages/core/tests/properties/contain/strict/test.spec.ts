import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.contain'] }, browserslist: 'chrome 51' }],
  reject: [
    {
      code: stripIndent`
        #id {
          contain: strict(1px);
        }
      `,
      column: 12,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain.strict',
        '"strict()" function specified as contain',
        'Chrome 51',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain',
      ),
    },
  ],
});
