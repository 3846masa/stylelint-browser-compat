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
        features: ['properties.row-rule-inset-junction-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-inset-junction-end: overlap-join;
        }
      `,
      line: 2,
      column: 32,
      endLine: 2,
      endColumn: 44,
      message: messages.rejected(
        'properties.row-rule-inset-junction-end.overlap-join',
        '"overlap-join" value specified as row-rule-inset-junction-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule-inset-junction-end',
      ),
    },
  ],
});
