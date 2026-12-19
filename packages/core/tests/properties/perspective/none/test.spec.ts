import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.perspective'] }, browserslist: 'chrome 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          perspective: none(1px);
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.perspective.none',
        '"none()" function specified as perspective',
        'Chrome 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective',
      ),
    },
  ],
});
