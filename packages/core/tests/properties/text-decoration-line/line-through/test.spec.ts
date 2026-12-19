import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-decoration-line'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-line: line-through(1px);
        }
      `,
      column: 25,
      endColumn: 42,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-line.line-through',
        '"line-through()" function specified as text-decoration-line',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-line',
      ),
    },
  ],
});
