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
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media print {
          #id {
            break-before: auto;
          }
        }
      `,
      line: 3,
      column: 5,
      endLine: 3,
      endColumn: 17,
      message: messages.rejected(
        'properties.break-before.paged_context',
        '"break-before" in paged media',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
        '',
      ),
    },
    {
      code: stripIndent`
        @media print {
          #id {
            break-before: auto;
          }
        }
      `,
      line: 3,
      column: 19,
      endLine: 3,
      endColumn: 23,
      message: messages.rejected(
        'properties.break-before.auto',
        '"auto" value specified as break-before',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
        '',
      ),
    },
  ],
});
