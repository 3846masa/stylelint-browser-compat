import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overflow-y'] }, browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-y: visible(1px);
        }
      `,
      column: 15,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow-y.visible',
        '"visible()" function specified as overflow-y',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-y',
      ),
    },
  ],
});
