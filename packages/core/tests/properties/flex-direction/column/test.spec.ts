import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.flex-direction'] }, browserslist: 'chrome 20' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-direction: column(1px);
        }
      `,
      column: 19,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex-direction.column',
        '"column()" function specified as flex-direction',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction',
      ),
    },
  ],
});
