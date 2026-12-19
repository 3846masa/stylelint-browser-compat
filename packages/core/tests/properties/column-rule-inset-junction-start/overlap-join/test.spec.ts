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
        features: ['properties.column-rule-inset-junction-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-inset-junction-start: overlap-join;
        }
      `,
      line: 2,
      column: 37,
      endLine: 2,
      endColumn: 49,
      message: messages.rejected(
        'properties.column-rule-inset-junction-start.overlap-join',
        '"overlap-join" value specified as column-rule-inset-junction-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-inset-junction-start',
      ),
    },
  ],
});
