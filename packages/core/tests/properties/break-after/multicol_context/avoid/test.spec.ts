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
        features: ['properties', 'properties.break-after', 'properties.break-after.multicol_context'],
      },
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-after: avoid;
        }
      `,
      line: 3,
      column: 16,
      endLine: 3,
      endColumn: 21,
      message: messages.rejected(
        'properties.break-after.multicol_context.avoid',
        '"avoid" value for "break-after" in multicol layout',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
  ],
});
