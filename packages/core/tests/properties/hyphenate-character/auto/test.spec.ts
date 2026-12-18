import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.hyphenate-character'] }, browserslist: 'chrome 5' }],
  reject: [
    {
      code: stripIndent`
        #id {
          hyphenate-character: auto(1px);
        }
      `,
      column: 24,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.hyphenate-character.auto',
        '"auto()" function specified as hyphenate-character',
        'Chrome 5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-character',
      ),
    },
  ],
});
