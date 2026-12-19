import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scrollbar-color'] }, browserslist: 'chrome 120' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scrollbar-color: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scrollbar-color.auto',
        '"auto()" function specified as scrollbar-color',
        'Chrome 120',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color',
      ),
    },
  ],
});
