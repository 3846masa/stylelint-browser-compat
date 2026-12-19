import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.grid-template-columns'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-columns: fit-content(1px);
        }
      `,
      column: 26,
      endColumn: 42,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-columns.fit-content',
        '"fit-content()" function specified as grid-template-columns',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/fit-content_function',
      ),
    },
  ],
});
