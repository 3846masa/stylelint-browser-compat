import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.column-span'] }, browserslist: 'chrome 5' }],
  reject: [
    {
      code: stripIndent`
        #id {
          column-span: none(1px);
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.column-span.none',
        '"none()" function specified as column-span',
        'Chrome 5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span',
      ),
    },
  ],
});
