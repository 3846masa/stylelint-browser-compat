import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.flex-wrap'] }, browserslist: 'chrome 20' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-wrap: nowrap(1px);
        }
      `,
      column: 14,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex-wrap.nowrap',
        '"nowrap()" function specified as flex-wrap',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap',
      ),
    },
  ],
});
