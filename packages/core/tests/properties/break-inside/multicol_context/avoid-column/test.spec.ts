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
        features: ['properties', 'properties.break-inside', 'properties.break-inside.multicol_context'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-inside: avoid-column;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 29,
      message: messages.rejected(
        'properties.break-inside.multicol_context.avoid-column',
        '"avoid-column" value for "break-inside" in multicol layout',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-inside: avoid-column;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 29,
      message: messages.rejected(
        'properties.break-inside.avoid-column',
        '"avoid-column" value specified as break-inside',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
  ],
});
