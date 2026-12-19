/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 65',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a[href*="value" s] {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.attribute.case_sensitive_modifier',
        'Attribute selector with case-sensitive modifier',
        'Firefox 65',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors',
      ),
    },
    {
      code: stripIndent`
        a[href*="value" S] {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.attribute.case_sensitive_modifier',
        'Attribute selector with case-sensitive modifier',
        'Firefox 65',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors',
      ),
    },
  ],
});
