import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.transition-property'] }, browserslist: 'firefox 3.6' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-property: none(1px);
        }
      `,
      column: 24,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transition-property.none',
        '"none()" function specified as transition-property',
        'Firefox 3.6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property',
      ),
    },
  ],
});
