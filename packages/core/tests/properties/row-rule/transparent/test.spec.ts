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
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule: transparent;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.row-rule.transparent',
        '"transparent" value specified as row-rule',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule',
      ),
    },
  ],
});
