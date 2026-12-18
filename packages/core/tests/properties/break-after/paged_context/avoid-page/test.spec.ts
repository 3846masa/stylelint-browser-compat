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
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media print {
          #id {
            break-after: avoid-page;
          }
        }
      `,
      line: 3,
      column: 18,
      endLine: 3,
      endColumn: 28,
      message: messages.rejected(
        'properties.break-after.paged_context.avoid-page',
        '"avoid-page" value for "break-after" in paged media',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
    {
      code: stripIndent`
        @media print {
          #id {
            break-after: avoid-page;
          }
        }
      `,
      line: 3,
      column: 18,
      endLine: 3,
      endColumn: 28,
      message: messages.rejected(
        'properties.break-after.avoid-page',
        '"avoid-page" value specified as break-after',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
  ],
});
