import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-wrap-style'] }, browserslist: 'chrome 129' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap-style: balance(1px);
        }
      `,
      column: 20,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap-style.balance',
        '"balance()" function specified as text-wrap-style',
        'Chrome 129',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-style',
      ),
    },
  ],
});
