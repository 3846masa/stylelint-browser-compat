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
          flex-wrap: wrap-reverse(1px);
        }
      `,
      column: 14,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex-wrap.wrap-reverse',
        '"wrap-reverse()" function specified as flex-wrap',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap',
      ),
    },
  ],
});
