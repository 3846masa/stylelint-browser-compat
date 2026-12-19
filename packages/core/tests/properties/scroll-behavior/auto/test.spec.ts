import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-behavior'] }, browserslist: 'chrome 60' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-behavior: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-behavior.auto',
        '"auto()" function specified as scroll-behavior',
        'Chrome 60',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior',
      ),
    },
  ],
});
