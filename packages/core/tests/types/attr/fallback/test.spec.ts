/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: { features: ['selectors.before', 'properties.content', 'types.attr.type_function'] },
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id::before {
          content: attr(data-foo, "default") " ";
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'types.attr.fallback',
        'Fallback value for attr()',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr',
      ),
    },
    {
      code: stripIndent`
        #id::before {
          content: attr(data-foo string, "default") " ";
        }
      `,
      line: 2,
      column: 34,
      endLine: 2,
      endColumn: 43,
      message: messages.rejected(
        'types.attr.fallback',
        'Fallback value for attr()',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr',
      ),
    },
  ],
});
