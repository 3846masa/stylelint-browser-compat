import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-synthesis-style'] }, browserslist: 'chrome 96' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis-style: auto(1px);
        }
      `,
      column: 25,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis-style.auto',
        '"auto()" function specified as font-synthesis-style',
        'Chrome 96',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-style',
      ),
    },
  ],
});
