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
        features: ['properties', 'properties.break-inside', 'properties.break-inside.paged_context'],
      },
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media print {
          #id {
            break-inside: avoid-page;
          }
        }
      `,
      line: 3,
      column: 19,
      endLine: 3,
      endColumn: 29,
      message: messages.rejected(
        'properties.break-inside.paged_context.avoid-page',
        '"avoid-page" value for "break-inside" in paged media',
        'Safari 15.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
  ],
});
