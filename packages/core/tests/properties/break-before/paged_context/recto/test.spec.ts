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
        features: ['properties', 'properties.break-before', 'properties.break-before.paged_context'],
      },
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media print {
          #id {
            break-before: recto;
          }
        }
      `,
      line: 3,
      column: 19,
      endLine: 3,
      endColumn: 24,
      message: messages.rejected(
        'properties.break-before.paged_context.recto',
        '"recto" value for "break-before" in paged media',
        'Safari 15.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
        '',
      ),
    },
  ],
});
