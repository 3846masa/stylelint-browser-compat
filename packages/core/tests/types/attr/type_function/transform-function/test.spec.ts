/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.attr', 'types.attr.type_function'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<transform-function>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 62,
      message: messages.rejected(
        'types.attr.type_function.transform-function',
        '"transform-function" syntax for attr()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function',
      ),
    },
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<transform-function>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 62,
      message: messages.rejected(
        'types.type',
        '"type()" function',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/type',
      ),
    },
  ],
});
