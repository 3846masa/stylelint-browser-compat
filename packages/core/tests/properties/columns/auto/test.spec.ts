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
        features: ['properties.columns'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          columns: auto;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.columns.auto',
        '"auto" value specified as columns',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/columns',
      ),
    },
  ],
});
