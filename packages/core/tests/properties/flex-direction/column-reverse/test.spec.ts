import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 80' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-direction: column-reverse;
        }
      `,
      column: 19,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.flex-direction.column-reverse',
        '"column-reverse" value specified as flex-direction',
        'Firefox 80',
        'Before Firefox 81, overflow with <code>column-reverse</code> was unsupported.',
        '<a href="https://bugzil.la/1042151">bug 1042151</a>. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction',
      ),
    },
  ],
});
