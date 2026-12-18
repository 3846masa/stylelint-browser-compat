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
        features: ['properties.column-wrap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-wrap: auto;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.column-wrap.auto',
        '"auto" value specified as column-wrap',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-wrap',
      ),
    },
  ],
});
