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
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-after: always;
        }
      `,
      line: 3,
      column: 16,
      endLine: 3,
      endColumn: 22,
      message: messages.rejected(
        'properties.break-after.multicol_context.always',
        '"always" value for "break-after" in multicol layout',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-after: always;
        }
      `,
      line: 3,
      column: 16,
      endLine: 3,
      endColumn: 22,
      message: messages.rejected(
        'properties.break-after.always',
        '"always" value specified as break-after',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
        '',
      ),
    },
  ],
});
