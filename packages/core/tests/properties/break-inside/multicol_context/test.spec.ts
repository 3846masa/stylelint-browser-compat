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
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-inside: auto;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 15,
      message: messages.rejected(
        'properties.break-inside.multicol_context',
        '"break-inside" in multicol layout',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-count: 2;
          break-inside: auto;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 21,
      message: messages.rejected(
        'properties.break-inside.auto',
        '"auto" value specified as break-inside',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
        '',
      ),
    },
  ],
});
