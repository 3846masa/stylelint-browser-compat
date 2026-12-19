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
        features: ['properties', 'properties.break-after'],
      },
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-after: auto;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 14,
      message: messages.rejected(
        'properties.break-after.multicol_context',
        '"break-after" in multicol layout',
        'Safari 15.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
  ],
});
