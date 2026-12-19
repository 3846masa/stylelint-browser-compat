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
        features: ['properties.column-rule-visibility-items'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-visibility-items: between;
        }
      `,
      line: 2,
      column: 33,
      endLine: 2,
      endColumn: 40,
      message: messages.rejected(
        'properties.column-rule-visibility-items.between',
        '"between" value specified as column-rule-visibility-items',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-visibility-items',
      ),
    },
  ],
});
