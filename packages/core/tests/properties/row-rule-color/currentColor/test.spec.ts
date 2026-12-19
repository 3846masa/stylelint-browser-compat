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
        features: ['properties.row-rule-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-color: currentColor;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.row-rule-color.currentColor',
        '"currentColor" value specified as row-rule-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule-color',
      ),
    },
  ],
});
