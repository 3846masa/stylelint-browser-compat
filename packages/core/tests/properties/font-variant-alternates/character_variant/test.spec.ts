/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.font-variant-alternates'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-alternates: character-variant(1);
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 48,
      message: messages.rejected(
        'properties.font-variant-alternates.character_variant',
        'character-variant() function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-alternates',
      ),
    },
  ],
});
