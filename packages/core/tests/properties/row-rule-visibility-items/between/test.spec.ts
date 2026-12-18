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
        features: ['properties.row-rule-visibility-items'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-visibility-items: between;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.row-rule-visibility-items.between',
        '"between" value specified as row-rule-visibility-items',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule-visibility-items',
      ),
    },
  ],
});
