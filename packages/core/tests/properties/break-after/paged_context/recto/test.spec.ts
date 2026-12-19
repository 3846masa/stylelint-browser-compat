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
        features: ['properties', 'properties.break-after', 'properties.break-after.paged_context'],
      },
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media print {
          #id {
            break-after: recto;
          }
        }
      `,
      line: 3,
      column: 18,
      endLine: 3,
      endColumn: 23,
      message: messages.rejected(
        'properties.break-after.paged_context.recto',
        '"recto" value for "break-after" in paged media',
        'Safari 15.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
  ],
});
