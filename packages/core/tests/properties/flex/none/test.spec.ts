import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.flex'] }, browserslist: 'chrome 20' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex: none(1px);
        }
      `,
      column: 9,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex.none',
        '"none()" function specified as flex',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex',
      ),
    },
  ],
});
