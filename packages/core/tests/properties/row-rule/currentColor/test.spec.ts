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
        features: ['properties.row-rule'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule: currentColor;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.row-rule.currentColor',
        '"currentColor" value specified as row-rule',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule',
      ),
    },
  ],
});
