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
        features: ['properties.column-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-width: auto;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.column-width.auto',
        '"auto" value specified as column-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-width',
      ),
    },
  ],
});
