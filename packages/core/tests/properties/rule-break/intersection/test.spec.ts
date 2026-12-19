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
        features: ['properties.rule-break'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule-break: intersection;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.rule-break.intersection',
        '"intersection" value specified as rule-break',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rule-break',
      ),
    },
  ],
});
