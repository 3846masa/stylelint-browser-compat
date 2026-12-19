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
        features: ['properties.rule'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule: ridge;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.rule.ridge',
        '"ridge" value specified as rule',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rule',
      ),
    },
  ],
});
