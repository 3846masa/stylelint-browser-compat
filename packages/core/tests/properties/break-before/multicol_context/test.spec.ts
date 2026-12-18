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
        features: ['properties', 'properties.break-before'],
      },
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-before: auto;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 15,
      message: messages.rejected(
        'properties.break-before.multicol_context',
        '"break-before" in multicol layout',
        'Safari 15.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
        '',
      ),
    },
  ],
});
