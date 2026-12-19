import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.perspective-origin'] }, browserslist: 'chrome 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          perspective-origin: center(1px);
        }
      `,
      column: 23,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.perspective-origin.center',
        '"center()" function specified as perspective-origin',
        'Chrome 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective-origin',
      ),
    },
  ],
});
