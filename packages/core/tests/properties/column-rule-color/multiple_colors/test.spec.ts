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
        features: ['properties.column-rule-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-color: red blue;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.column-rule-color.multiple_colors',
        'multiple colors for column-rule-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-color',
      ),
    },
  ],
});
