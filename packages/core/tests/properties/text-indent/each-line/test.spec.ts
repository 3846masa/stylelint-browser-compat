import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 145' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-indent: each-line;
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-indent.each-line',
        '"each-line" value specified as text-indent',
        'Chrome 145',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-indent',
      ),
    },
  ],
});
