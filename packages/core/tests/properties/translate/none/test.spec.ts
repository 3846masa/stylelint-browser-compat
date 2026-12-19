import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.translate'] }, browserslist: 'chrome 103' }],
  reject: [
    {
      code: stripIndent`
        #id {
          translate: none(1px);
        }
      `,
      column: 14,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.translate.none',
        '"none()" function specified as translate',
        'Chrome 103',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate',
      ),
    },
  ],
});
