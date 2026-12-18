/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-width: thin;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.column-rule-width',
        '"column-rule-width" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-rule-width: thin;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.column-rule-width.thin',
        '"thin" value specified as column-rule-width',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-width',
      ),
    },
  ],
});
