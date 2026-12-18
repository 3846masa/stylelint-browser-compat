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
        features: ['properties', 'properties.break-inside'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media print {
          #id {
            break-inside: auto;
          }
        }
      `,
      line: 3,
      column: 5,
      endLine: 3,
      endColumn: 17,
      message: messages.rejected(
        'properties.break-inside.paged_context',
        '"break-inside" in paged media',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
    {
      code: stripIndent`
        @media print {
          #id {
            break-inside: auto;
          }
        }
      `,
      line: 3,
      column: 19,
      endLine: 3,
      endColumn: 23,
      message: messages.rejected(
        'properties.break-inside.auto',
        '"auto" value specified as break-inside',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
  ],
});
