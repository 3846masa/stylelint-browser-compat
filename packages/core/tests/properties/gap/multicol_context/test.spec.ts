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
        features: ['properties', 'properties.gap'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          gap: 1px;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 6,
      message: messages.rejected(
        'properties.gap.multicol_context',
        '"gap" in multicol layout',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap',
        '',
      ),
    },
  ],
});
