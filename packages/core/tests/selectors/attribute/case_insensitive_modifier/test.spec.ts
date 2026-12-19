/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 46',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a[href*="value" i] {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.attribute.case_insensitive_modifier',
        'Attribute selector with case-insensitive modifier',
        'Firefox 46',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors',
      ),
    },
    {
      code: stripIndent`
        a[href*="value" I] {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.attribute.case_insensitive_modifier',
        'Attribute selector with case-insensitive modifier',
        'Firefox 46',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors',
      ),
    },
  ],
});
