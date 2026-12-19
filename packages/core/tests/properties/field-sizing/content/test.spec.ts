import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.field-sizing'] }, browserslist: 'chrome 122' }],
  reject: [
    {
      code: stripIndent`
        #id {
          field-sizing: content(1px);
        }
      `,
      column: 17,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.field-sizing.content',
        '"content()" function specified as field-sizing',
        'Chrome 122',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing',
      ),
    },
  ],
});
