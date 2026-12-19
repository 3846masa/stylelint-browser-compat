import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.cursor'] }, browserslist: 'ios_saf 13.3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: text(1px);
        }
      `,
      column: 11,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.text',
        '"text()" function specified as cursor',
        'iOS Safari 13.3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
