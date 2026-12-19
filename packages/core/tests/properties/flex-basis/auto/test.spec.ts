import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.flex-basis'] }, browserslist: 'chrome 21' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-basis: auto(1px);
        }
      `,
      column: 15,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex-basis.auto',
        '"auto()" function specified as flex-basis',
        'Chrome 21',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis',
      ),
    },
  ],
});
