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
        features: ['properties.rule-overlap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule-overlap: column-over-row;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.rule-overlap.column-over-row',
        '"column-over-row" value specified as rule-overlap',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rule-overlap',
      ),
    },
  ],
});
