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
        #id::before { content: attr(data-x type(<declaration-value>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 61,
      message: messages.rejected(
        'types.type',
        '"type()" function',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/type',
      ),
    },
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<declaration-value>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 61,
      message: messages.rejected(
        'types.attr.declaration-value',
        '<declaration-value> for attr()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr',
      ),
    },
    {
      code: stripIndent`
        #id::before { content: attr(data-x type(<declaration-value>)); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 61,
      message: messages.rejected(
        'types.attr.type_function',
        'type() function for attr()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr#type',
      ),
    },
  ],
});
