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
        features: ['properties', 'properties.break-before', 'properties.break-before.multicol_context'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-before: always;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 23,
      message: messages.rejected(
        'properties.break-before.multicol_context.always',
        '"always" value for "break-before" in multicol layout',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-before: always;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 23,
      message: messages.rejected(
        'properties.break-before.always',
        '"always" value specified as break-before',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
        '',
      ),
    },
  ],
});
