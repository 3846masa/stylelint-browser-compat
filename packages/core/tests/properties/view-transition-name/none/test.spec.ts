import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.view-transition-name'] }, browserslist: 'chrome 110' }],
  reject: [
    {
      code: stripIndent`
        #id {
          view-transition-name: none(1px);
        }
      `,
      column: 25,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.view-transition-name.none',
        '"none()" function specified as view-transition-name',
        'Chrome 110',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-name',
      ),
    },
  ],
});
