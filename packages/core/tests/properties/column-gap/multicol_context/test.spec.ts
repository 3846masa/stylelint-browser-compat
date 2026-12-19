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
        features: ['properties', 'properties.column-gap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          column-gap: 1px;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.column-count',
        '"column-count" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-count',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-count: 2;
          column-gap: 1px;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 13,
      message: messages.rejected(
        'properties.column-gap.multicol_context',
        '"column-gap" in multicol layout',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap',
        '',
      ),
    },
  ],
});
