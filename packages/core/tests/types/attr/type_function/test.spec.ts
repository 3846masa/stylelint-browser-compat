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
        features: ['types.attr'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<color>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 49,
      message: messages.rejected(
        'types.attr.type_function.color',
        '"color" syntax for attr()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value',
      ),
    },
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<color>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 49,
      message: messages.rejected(
        'types.type',
        '"type()" function',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/type',
      ),
    },
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<color>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 49,
      message: messages.rejected(
        'types.attr.type_function',
        'type() function for attr()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr#type',
      ),
    },
  ],
});
