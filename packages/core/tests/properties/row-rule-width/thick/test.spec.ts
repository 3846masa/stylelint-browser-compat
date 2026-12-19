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
        features: ['properties.row-rule-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-width: thick;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.row-rule-width.thick',
        '"thick" value specified as row-rule-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule-width',
      ),
    },
  ],
});
