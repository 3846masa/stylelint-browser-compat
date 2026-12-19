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
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule: currentColor;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.rule.currentColor',
        '"currentColor" value specified as rule',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rule',
      ),
    },
  ],
});
